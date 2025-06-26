import ProductReview from '../models/productReview.model.js';
import { Op } from 'sequelize';

// Tạo review
export const createReview = async (userId, productId, data) => {
  return await ProductReview.create({
    user_id: userId,
    product_id: productId,
    rating: data.rating,
    comment: data.comment,
  });
};

// Lấy danh sách review theo productId
export const getReviewsByProductId = async (productId) => {
  return await ProductReview.findAll({
    where: { product_id: productId },
    include: ['user'],
  });
};

// Xoá mềm review
export const deleteReview = async (reviewId) => {
  const review = await ProductReview.findByPk(reviewId);
  if (!review) return null;

  await review.destroy();  // Soft delete (paranoid true)
  return true;
};

// Lấy danh sách review đã xoá (dùng cho admin)
export const getDeletedReviews = async () => {
  return await ProductReview.findAll({
    paranoid: false,
    where: {
      deleted_at: {
        [Op.not]: null,
      },
    },
  });
};

// Khôi phục review đã xoá
export const restoreReview = async (reviewId) => {
  const review = await ProductReview.findByPk(reviewId, { paranoid: false });
  if (!review || !review.deleted_at) return null;

  await review.restore();
  return review;
};
