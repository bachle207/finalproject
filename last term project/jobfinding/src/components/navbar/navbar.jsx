import React from "react";
import "./navbar.css";
import logo from "./agk.jpg";

export default function Navbar() {
    return (
        <div className="navbar-wrapper">
            <div className="navbar-container">

                <div className="navbar-left">
                    <img src={logo} alt="logo" className="navbar-logo" />

                    <a>Bảng giá</a>

                    <a className="promo">
                        Khuyến mãi <span className="hot-badge">HOT</span>
                    </a>

                    <a>Đăng tin miễn phí</a>

                    <a className="active-link">
                        Tìm ứng viên
                        <div className="underline"></div>
                    </a>

                    <a>Trợ giúp</a>
                </div>

                <div className="navbar-right">
                    <div className="nav-group">
                        <p className="small-text">Nhà Tuyển Dụng</p>
                        <a>Đăng ký/Đăng nhập</a>
                    </div>

                    <div className="nav-group">
                        <p className="small-text">Đi tới trang của</p>
                        <a>Người Tìm Việc</a>
                    </div>


                    <button>
                        <img
                            src="https://flagcdn.com/us.svg"
                            alt="flag"
                            className="flag-icon"
                        />
                    </button>
                </div>
            </div>
        </div>
    );
}
