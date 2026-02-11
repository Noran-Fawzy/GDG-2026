import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Footer.css";

import {
  FaFacebook,
  FaGithub,
  FaGoogle,
  FaTwitter,
  FaMicrosoft,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="py-5 text-white" style={{ backgroundColor: "#1E293B" }}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <div className="d-flex align-items-center mb-3">
              <img src={logo} alt="Byway" width="40" className="me-2" />
              <h4 className="fw-bold m-0">Byway</h4>
            </div>
            <p
              className=" small"
              style={{ lineHeight: "1.8", maxWidth: "320px", color: "#CBD5E1" }}
            >
              Empowering learners through accessible and engaging online
              education. Byway is a leading online learning platform dedicated
              to providing high-quality, flexible, and affordable educational
              experiences.
            </p>
          </div>

          <div className="col-6 col-lg-2 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-4">Get Help</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="#"
                  className="text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  Contact Us
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="#"
                  className=" text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  Latest Articles
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="#"
                  className=" text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-2 mb-4 mb-lg-0">
            <h6 className="fw-bold mb-4">Programs</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link
                  to="#"
                  className="text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  Art & Design
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="#"
                  className="text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  Business
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="#"
                  className="text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  IT & Software
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="#"
                  className="text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  Languages
                </Link>
              </li>
              <li className="mb-2">
                <Link
                  to="#"
                  className="text-decoration-none small"
                  style={{ color: "#CBD5E1" }}
                >
                  Programming
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h6 className="fw-bold mb-4">Contact Us</h6>
            <p className=" small mb-2" style={{ color: "#CBD5E1" }}>
              Address: 123 Main Street, Anytown, CA 12345
            </p>
            <p className=" small mb-2" style={{ color: "#CBD5E1" }}>
              Tel: +(123) 456-7890
            </p>
            <p className=" small mb-4" style={{ color: "#CBD5E1" }}>
              Mail: bywayedu@webkul.in
            </p>

            <div className="d-flex gap-3 fs-5 mt-3">
              <a
                href="#"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "50%", 
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#DB4437",
                  textDecoration: "none",
                }}
              >
                <FaGoogle />
              </a>
              <a
                href="#"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "50%",
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#1DA1F2",
                  textDecoration: "none",
                }}
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "50%",
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0078D4",
                  textDecoration: "none",
                }}
              >
                <FaMicrosoft />
              </a>
              <a
                href="#"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "50%",
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "#000",
                  borderRadius: "50%",
                  padding: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                <FaGithub />
</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;