import * as productReviewService from '../services/productReview.service.js';

// Tạo review
export const createProductReview = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    const { rating, comment } = req.body;

    // console.log('User ID:', userId);
    // console.log('Product ID:', productId);
    // console.log('Rating:', rating);

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating phải từ 1 đến 5' });
    }

    const review = await productReviewService.createReview(userId, productId, { rating, comment });

    if (!review) {
      return res.status(404).json({ message: 'Not found - Possibly invalid productId' });
    }

    res.status(201).json(review);
  } catch (error) {
    console.error('Error when creating review:', error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};


// Lấy review theo sản phẩm
export const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const reviews = await productReviewService.getReviewsByProductId(productId);
    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy review' });
  }
};

// Xoá mềm review (Admin-only and Owner)
export const deleteProductReview = async (req, res) => {
  try {
    const { id } = req.params;
    const review = await ProductReview.findByPk(id);

    if (!review) {
      return res.status(404).json({ message: 'Không tìm thấy review' });
    }

    // ✅ Kiểm tra quyền: Admin hoặc chính chủ review
    if (req.user.role !== 'admin' && req.user.id !== review.user_id) {
      return res.status(403).json({ message: 'Bạn không có quyền xoá review này' });
    }

    await review.destroy();
    res.json({ message: 'Xoá review thành công (soft delete)' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server khi xoá review' });
  }
};

// Lấy danh sách review đã xoá
export const getDeletedReviews = async (req, res) => {
  try {
    const reviews = await productReviewService.getDeletedReviews();
    res.json(reviews);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy danh sách review đã xoá' });
  }
};

// Khôi phục review đã xoá
export const restoreReview = async (req, res) => {
  try {
    const { id } = req.params;
    const restored = await productReviewService.restoreReview(id);
    if (!restored) {
      return res.status(404).json({ message: 'Không tìm thấy review để khôi phục' });
    }
    res.json({ message: 'Khôi phục review thành công' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi server khi khôi phục review' });
  }
};
