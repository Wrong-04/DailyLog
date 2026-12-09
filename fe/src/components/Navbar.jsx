import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">
          DailyLog
        </Link>

        <div className="navbar-nav me-auto">
          <NavLink className="nav-link" to="/" end>
            Trang chủ
          </NavLink>
          <NavLink className="nav-link" to="/my-diaries">
            Nhật ký của tôi
          </NavLink>
        </div>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-primary btn-sm" to="/login">
            Đăng nhập
          </Link>
          <Link className="btn btn-primary btn-sm" to="/register">
            Đăng ký
          </Link>
        </div>
      </div>
    </nav>
  );
}
