import Slide from '../models/slide.model.js'

export const getAllSlide = async () => {
    try {
        const slide = await Slide.findAll({ order: [['id', 'DESC']] });
        return slide
    } catch (error) {
        throw error
    }
}

export const AddSlide = async (slide) => {
    try {
        const newSlide = await Slide.create(slide)
        return newSlide
    } catch (error) {
        throw error
    }
}

export const DeleteSlide = async (id) => {
     try {
    const slide = await Slide.findByPk(id);

    if (!slide) {
      throw new Error('Không tìm thấy slide');
    }
    // Xóa khỏi database
    await slide.destroy();

    const res = slide.dataValues
    return { res, message: 'Xóa slide thành công' };
  } catch (error) {
    console.error('Lỗi khi xóa slide:', error.message);
    throw error;
  }
}