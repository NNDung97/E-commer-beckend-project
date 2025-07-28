import fs from 'fs';
import path from 'path';
import * as slideService from '../services/slide.service.js'

// [POST] Upload slide
export const uploadSlide = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Chưa chọn file' });
    }

    const url = `/uploads/slide/${req.file.filename}`;
    // const slide = await Slide.create({
    //   filename: req.file.filename,
    //   url: url
    // });

    const slideData = {
      title: req.body.title,
      image_url: req.file.filename,
      link_url: url,
      order: req.body.order || 0,
      active: true
    };
    const newSlide = await slideService.AddSlide(slideData);
    res.status(201).json({ message: 'Upload thành công', newSlide });
  } catch (error) {
     // Nếu có lỗi, xóa file ảnh đã upload
    if (req.file) {
      const filePath = path.join('uploads', 'slide', req.file.filename);
      fs.unlink(filePath, (err) => {
        if (err) console.error('Xóa file thất bại:', err);
      });
    }
    res.status(500).json({ message: 'Lỗi upload slide', error: error.message });
  }
};

// [GET] Lấy danh sách slide
export const getSlides = async (req, res) => {
  try {
    const slides = await slideService.getAllSlide();
    res.json(slides);
  } catch (error) {
    res.status(500).json({ message: 'Lỗi lấy danh sách slide', error: error.message });
  }
};

// [DELETE] Xoá slide theo ID
export const deleteSlide = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await slideService.DeleteSlide(id)

    const filePath = path.resolve('uploads', 'slide', response.res.image_url);

    // Xoá file vật lý
    fs.unlink(filePath, (err) => {
      if (err) console.error('Xóa file thất bại:', err.message);
    });
    res.json({ message: 'Đã xóa slide' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi xóa slide', error: error.message });
  }
};
