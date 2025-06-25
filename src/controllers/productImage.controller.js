import { createProductImages, getProductImagesByProductId } from '../services/productImage.service.js';
import path from 'path';

export const uploadProductImages = async (req, res) => {
  try {
    const { productId } = req.body;
    const files = req.files;

    if (!productId) {
      return res.status(400).json({ message: 'Missing productId' });
    }

    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'No image files uploaded' });
    }

    const imageUrls = files.map(file => path.join('uploads', file.filename));

    await createProductImages(productId, imageUrls);

    res.status(201).json({ message: 'Product images uploaded successfully', images: imageUrls });
  } catch (error) {
    console.error('Error uploading product images:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getImagesByProductId = async (req, res) => {
  try {
    const { productId } = req.params;

    const images = await getProductImagesByProductId(productId);

    res.status(200).json(images);
  } catch (error) {
    console.error('Error fetching product images:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
