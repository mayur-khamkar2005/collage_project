const fs = require('fs');
const path = require('path');
const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');
const Product = require('../models/Product');
const { PAGINATION } = require('../config/constants');

const DEFAULT_PRODUCT_IMAGE = '/images/default-product.svg';
const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
const isRemoteImageUrl = (value) =>
  typeof value === 'string' && /^(http|https):\/\//i.test(value.trim());

const resolveStoredImagePath = (imageUrl) => {
  if (
    !imageUrl ||
    imageUrl === DEFAULT_PRODUCT_IMAGE ||
    imageUrl.startsWith('http://') ||
    imageUrl.startsWith('https://')
  ) {
    return null;
  }

  return path.resolve(__dirname, '../../public', imageUrl.replace(/^\/+/, ''));
};

const deleteStoredImage = (imageUrl) => {
  const storedImagePath = resolveStoredImagePath(imageUrl);

  if (storedImagePath && fs.existsSync(storedImagePath)) {
    fs.unlinkSync(storedImagePath);
  }
};

const readImageInput = (body = {}) => {
  const rawValue = body.imageUrl ?? body.image;

  if (typeof rawValue !== 'string') {
    return null;
  }

  const imageValue = rawValue.trim();

  if (!imageValue) {
    return null;
  }

  if (isRemoteImageUrl(imageValue) || imageValue.startsWith('/images/')) {
    return imageValue;
  }

  throw new ApiError(400, 'Image URL must start with http://, https://, or /images/');
};

exports.getProducts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || PAGINATION.DEFAULT_PAGE;
    const limit = parseInt(req.query.limit, 10) || PAGINATION.DEFAULT_LIMIT;
    const skip = (page - 1) * limit;

    const query = {};

    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    if (req.query.category && req.query.category !== 'all') {
      query.category = req.query.category;
    }

    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};

      if (req.query.minPrice) {
        query.price.$gte = parseFloat(req.query.minPrice);
      }

      if (req.query.maxPrice) {
        query.price.$lte = parseFloat(req.query.maxPrice);
      }
    }

    let sort = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price-low':
          sort = { price: 1 };
          break;
        case 'price-high':
          sort = { price: -1 };
          break;
        case 'rating':
          sort = { ratings: -1 };
          break;
        default:
          sort = { createdAt: -1 };
      }
    }

    const products = await Product.find(query).sort(sort).skip(skip).limit(limit).lean();
    const total = await Product.countDocuments(query);

    res.status(200).json(
      new ApiResponse(
        200,
        {
          products,
          pagination: {
            current: page,
            pages: Math.max(1, Math.ceil(total / limit)),
            total
          }
        },
        'Products fetched successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).lean();

    if (!product) {
      return next(new ApiError(404, 'Product not found'));
    }

    res.status(200).json(new ApiResponse(200, product, 'Product fetched successfully'));
  } catch (error) {
    next(error);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const imagePath = req.file
      ? `/images/${req.file.filename}`
      : readImageInput(req.body) || DEFAULT_PRODUCT_IMAGE;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      image: imagePath
    });

    res.status(201).json(new ApiResponse(201, product, 'Product created successfully'));
  } catch (error) {
    next(error);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    const hasImageInput = hasOwn(req.body, 'imageUrl') || hasOwn(req.body, 'image');

    if (!product) {
      return next(new ApiError(404, 'Product not found'));
    }

    if (req.file) {
      deleteStoredImage(product.image);
      product.image = `/images/${req.file.filename}`;
    } else if (hasImageInput) {
      const nextImage = readImageInput(req.body);

      if (nextImage && nextImage !== product.image) {
        deleteStoredImage(product.image);
        product.image = nextImage;
      }
    }

    if (req.body.name !== undefined) {
      product.name = req.body.name;
    }
    if (req.body.description !== undefined) {
      product.description = req.body.description;
    }
    if (req.body.price !== undefined) {
      product.price = req.body.price;
    }
    if (req.body.category !== undefined) {
      product.category = req.body.category;
    }
    if (req.body.stock !== undefined) {
      product.stock = req.body.stock;
    }

    const updatedProduct = await product.save();

    res.status(200).json(new ApiResponse(200, updatedProduct, 'Product updated successfully'));
  } catch (error) {
    next(error);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return next(new ApiError(404, 'Product not found'));
    }

    deleteStoredImage(product.image);

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json(new ApiResponse(200, null, 'Product deleted successfully'));
  } catch (error) {
    next(error);
  }
};
