import app from './app.js';
import sequelize from './src/config/database.js';
import './src/models/index.js';

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => {
    console.log('✅ Kết nối DB Sequelize thành công!');
    return sequelize.sync(); // sync database
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server is running at http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Kết nối DB thất bại:', err);
  });
