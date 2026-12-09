# Nhật ký cá nhân (DailyLog - SDN302)

Khung dự án MERN gọn nhẹ tách `be/` (port `9999`) và `fe/` (port `3000`) cho đề tài **3. Nhật ký cá nhân**:
- Quản lý bài viết nhật ký cá nhân của user.
- Thêm, sửa đổi và xóa bài viết.
- Bật/tắt chế độ hiển thị (`isPublic`) để người khác đọc và bình luận.

---

## Cấu trúc thư mục

```text
DailyLog/
├── be/                               # Backend (http://localhost:9999)
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js         # register, login, getMe
│   │   ├── diaryController.js        # CRUD nhật ký + toggle isPublic
│   │   └── commentController.js      # Xem, thêm, xóa bình luận
│   ├── middleware/authMiddleware.js  # protect (JWT)
│   ├── models/
│   │   ├── User.js
│   │   ├── Diary.js
│   │   └── Comment.js
│   ├── routes/api.js
│   ├── .env.sample
│   ├── package.json
│   └── server.js
└── fe/                               # Frontend (http://localhost:3000)
    ├── src/
    │   ├── components/Navbar.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx          # Nhật ký công khai
    │   │   ├── MyDiariesPage.jsx     # Nhật ký cá nhân + isPublic
    │   │   ├── DiaryDetailPage.jsx   # Chi tiết & bình luận
    │   │   ├── LoginPage.jsx
    │   │   └── RegisterPage.jsx
    │   ├── services/
    │   │   ├── authService.js
    │   │   ├── diaryService.js
    │   │   └── commentService.js
    │   ├── utils/axiosInstance.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.sample
    ├── index.html
    ├── package.json
    └── vite.config.js                # port 3000
```

---

## Cách chạy

1. Đảm bảo MongoDB đang chạy ở `mongodb://127.0.0.1:27017`.
2. **Terminal 1 — Backend (`http://localhost:9999`):**
   ```bash
   cd be
   npm install
   npm run dev
   ```
3. **Terminal 2 — Frontend (`http://localhost:3000`):**
   ```bash
   cd fe
   npm install
   npm run dev
   ```
