import app from './app';
import mongoose from 'mongoose';

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/meron';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB ga ulanish muvaffaqiyatli');
    startServer();
  })
  .catch(err => {
    console.error('❌ MongoDB ulanmadi:', err.message);
    console.log('⚠️  MongoDB bo\'lmasa ham server ishga tushadi');
    console.log('⚠️  Iltimos, MongoDB ni ishga tushiring: mongodb://localhost:27017');
    startServer();
  });

function startServer() {
  app.listen(PORT, () => {
    console.log(`🚀 Server ${PORT} portda ishga tushdi`);
    console.log(`📡 API: http://localhost:${PORT}/api`);
  });
}