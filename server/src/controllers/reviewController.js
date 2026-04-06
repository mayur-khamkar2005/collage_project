const ApiError = require('../utils/apiError');
const ApiResponse = require('../utils/apiResponse');
const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Get reviews for a product
// @route   GET /api/v1/reviews/product/:productId
// @access  Public
exports.getProductReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(
      new ApiResponse(200, reviews, 'Reviews fetched successfully')
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Add/Update review
// @route   POST /api/v1/reviews
// @access  Private
exports.addReview = async (req, res, next) => {
  try {
    const { productId, rating, comment } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return next(new ApiError(404, 'Product not found'));
    }

    // Check if user already reviewed
    const existingReview = await Review.findOne({
      user: req.user.id,
      product: productId
    });

    if (existingReview) {
      // Update existing review
      existingReview.rating = rating;
      existingReview.comment = comment;
      await existingReview.save();

      // Update product rating
      await updateProductRating(productId);

      return res.status(200).json(
        new ApiResponse(200, existingReview, 'Review updated successfully')
      );
    }
    

    // Create new review
    const review = await Review.create({
      user: req.user.id,
      product: productId,
      rating,
      comment
    });

    // Update product rating
    await updateProductRating(productId);

    res.status(201).json(
      new ApiResponse(201, review, 'Review added successfully')
    );
  } catch (error) {
    if (error.code === 11000) {
      return next(new ApiError(400, 'You have already reviewed this product'));
    }
    next(error);
  }
};

// @desc    Delete review
// @route   DELETE /api/v1/reviews/:id
// @access  Private
exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return next(new ApiError(404, 'Review not found'));
    }

    // Check if user owns the review
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(new ApiError(403, 'Not authorized to delete this review'));
    }

    const productId = review.product;
    await Review.findByIdAndDelete(req.params.id);

    // Update product rating
    await updateProductRating(productId);

    res.status(200).json(
      new ApiResponse(200, null, 'Review deleted successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Helper function to update product rating
async function updateProductRating(productId) {
  const reviews = await Review.find({ product: productId });
  
  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  await Product.findByIdAndUpdate(productId, {
    ratings: Math.round(avgRating * 10) / 10, // Round to 1 decimal
    numReviews: reviews.length
  });
}
