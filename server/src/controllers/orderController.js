const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');
const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return next(new ApiError(400, 'No order items'));
    }

    const sanitizedItems = [];
    let calculatedTotal = 0;

    for (const item of items) {
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        return next(new ApiError(400, 'Invalid quantity supplied'));
      }

      const product = await Product.findById(item.product);
      if (!product) {
        return next(new ApiError(404, 'One or more products could not be found'));
      }

      if (product.stock < quantity) {
        return next(new ApiError(400, `Insufficient stock for ${product.name}`));
      }

      sanitizedItems.push({
        product: product._id,
        name: product.name,
        quantity,
        price: product.price,
        image: product.image
      });

      calculatedTotal += product.price * quantity;
    }

    const order = await Order.create({
      user: req.user.id,
      items: sanitizedItems,
      shippingAddress,
      totalAmount: Number(calculatedTotal.toFixed(2))
    });

    for (const item of sanitizedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      });
    }

    res.status(201).json(new ApiResponse(201, order, 'Order created successfully'));
  } catch (error) {
    next(error);
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();

    res.status(200).json(new ApiResponse(200, orders, 'Orders fetched successfully'));
  } catch (error) {
    next(error);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name image price')
      .lean();

    if (!order) {
      return next(new ApiError(404, 'Order not found'));
    }

    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ApiError(403, 'Not authorized to view this order'));
    }

    res.status(200).json(new ApiResponse(200, order, 'Order fetched successfully'));
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return next(new ApiError(404, 'Order not found'));
    }

    order.status = status;
    const updatedOrder = await order.save();

    res.status(200).json(new ApiResponse(200, updatedOrder, 'Order status updated successfully'));
  } catch (error) {
    next(error);
  }
};
