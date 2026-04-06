const mongoose = require("mongoose");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const User = require("../models/User");
const Product = require("../models/Product");

// ✅ Common validation helper
const validateProductId = (productId) => {
  if (!productId) throw new ApiError(400, "Product ID is required");

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    throw new ApiError(400, "Invalid Product ID");
  }
};

exports.getWishlist = async (req, res, next) => {
  try {
    if (!req.user?.id) {
      return next(new ApiError(401, "Unauthorized"));
    }

    const user = await User.findById(req.user.id)
      .populate("wishlist")
      .lean();

    if (!user) {
      return next(new ApiError(404, "User not found"));
    }

    res
      .status(200)
      .json(new ApiResponse(200, user.wishlist, "Wishlist fetched"));
  } catch (error) {
    next(error);
  }
};

exports.addToWishlist = async (req, res, next) => {
  try {
    if (!req.user?.id) {
      return next(new ApiError(401, "Unauthorized"));
    }

    const { productId } = req.params;

    // ✅ validation
    validateProductId(productId);

    // ✅ product check
    const product = await Product.findById(productId);
    if (!product) {
      return next(new ApiError(404, "Product not found"));
    }

    // ✅ atomic add (no duplicates)
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $addToSet: { wishlist: productId } },
      { new: true }
    ).populate("wishlist");

    if (!user) {
      return next(new ApiError(404, "User not found"));
    }

    res
      .status(200)
      .json(new ApiResponse(200, user.wishlist, "Added to wishlist"));
  } catch (error) {
    next(error);
  }
};

exports.removeFromWishlist = async (req, res, next) => {
  try {
    if (!req.user?.id) {
      return next(new ApiError(401, "Unauthorized"));
    }

    const { productId } = req.params;

    // ✅ validation
    validateProductId(productId);

    // optional: product existence (can skip for performance)
    const product = await Product.findById(productId);
    if (!product) {
      return next(new ApiError(404, "Product not found"));
    }

    // ✅ atomic remove
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $pull: { wishlist: productId } },
      { new: true }
    ).populate("wishlist");

    if (!user) {
      return next(new ApiError(404, "User not found"));
    }

    res
      .status(200)
      .json(new ApiResponse(200, user.wishlist, "Removed from wishlist"));
  } catch (error) {
    next(error);
  }
};