const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Diary = require('./models/Diary');
const Comment = require('./models/Comment');

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB:', process.env.MONGO_URI);

    await Promise.all([
      Comment.deleteMany({}),
      Diary.deleteMany({}),
      User.deleteMany({}),
    ]);

    const hashedPassword = await bcrypt.hash('123456', 10);

    const [an, binh] = await User.insertMany([
      {
        username: 'Nguyễn Văn An',
        email: 'an@dailylog.com',
        password: hashedPassword,
      },
      {
        username: 'Trần Thị Bình',
        email: 'binh@dailylog.com',
        password: hashedPassword,
      },
    ]);

    const diaries = await Diary.insertMany([
      {
        title: 'Ngày đầu học SDN302',
        content: 'Hôm nay mình bắt đầu dựng API với Express và kết nối MongoDB bằng Mongoose.',
        isPublic: true,
        author: an._id,
      },
      {
        title: 'Ghi chú riêng tư của An',
        content: 'Danh sách việc cần hoàn thành trong tuần này và mật khẩu Wi-Fi phòng.',
        isPublic: false,
        author: an._id,
      },
      {
        title: 'Chia sẻ kinh nghiệm làm bài tập nhóm',
        content: 'Tách rõ routes, controllers và models giúp cả nhóm dễ chia việc và debug hơn.',
        isPublic: true,
        author: binh._id,
      },
      {
        title: 'Nhật ký cuối ngày (Riêng tư)',
        content: 'Hôm nay hơi mệt nhưng đã xong phần thiết kế schema MongoDB.',
        isPublic: false,
        author: binh._id,
      },
    ]);

    const [publicDiaryAn, , publicDiaryBinh] = diaries;

    await Comment.insertMany([
      {
        content: 'Cố lên An ơi, phần Mongoose quen tay là làm nhanh lắm!',
        diary: publicDiaryAn._id,
        author: binh._id,
      },
      {
        content: 'Cảm ơn Bình nhé, có gì mình hỏi thêm phần JWT.',
        diary: publicDiaryAn._id,
        author: an._id,
      },
      {
        content: 'Rất đồng ý, chia cấu trúc gọn như vậy xem luồng rất nhanh.',
        diary: publicDiaryBinh._id,
        author: an._id,
      },
    ]);

    console.log('Seeded collections successfully:');
    console.log('- users:    2');
    console.log('- diaries:  4 (2 public, 2 private)');
    console.log('- comments: 3');
    console.log('Sample accounts (password: 123456):');
    console.log('- an@dailylog.com');
    console.log('- binh@dailylog.com');
  } catch (error) {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
  }
}

seedDatabase();
