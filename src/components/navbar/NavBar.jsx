import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { FaSearch } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";


const Navbar = () => {
    return (
      // logo
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
        <div className="container">
          <Link
            className="navbar-brand fw-bold"
            style={{ color: "#334155" }}
            to="/"
          >
            <img
              src={logo}
              alt="Byway Logo"
              className="me-2"
              width="30"
              height="30"
            />
            Byway
          </Link>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link
                  className="nav-link"
                  style={{ color: "#334155" }}
                  to="/category"
                >
                  Categories
                </Link>
              </li>
            </ul>

            <form className="mx-auto w-50 position-relative">
              <input
                className="form-control ps-5"
                type="search"
                placeholder="Search courses..."
                style={{ color: "#334155" }}
              />
              <FaSearch
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "15px",
                  transform: "translateY(-50%)",
                  color: "#334155",
                }}
              />
            </form>

            <span className="nav-link" style={{ color: "#334155" }}>
              Tech on Bayway
            </span>

            <div className="d-flex align-items-center">
              <Link
                to="/cart"
                className="nav-link me-3"
                style={{ color: "#334155" }}
              >
                <i className="bi bi-cart"></i>
              </Link>
              
            <FaShoppingCart className="me-3" />

              <Link to="/Login" className="btn btn-outline-dark me-2">
                Log In
              </Link>
              <Link to="/SignUp" className="btn btn-dark">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
};

export default Navbar;