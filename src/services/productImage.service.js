import ProductImage from '../models/productImage.model.js';

export const createProductImages = async (productId, imageUrls) => {
  const imageData = imageUrls.map((url) => ({
    product_id: productId,
    image_url: url,
  }));

  return await ProductImage.bulkCreate(imageData);
};

export const getProductImagesByProductId = async (productId) => {
  return await ProductImage.findAll({
    where: { product_id: productId },
  });
};
