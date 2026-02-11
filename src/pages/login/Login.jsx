import React, { useState } from "react";
import {
  FaArrowRight,
  FaFacebook,
  FaGoogle,
  FaMicrosoft,
} from "react-icons/fa";
import loginImg from "../../assets/login.png";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (
      loginData.email === storedUser.email &&
      loginData.password === storedUser.password
    ) {
      alert("Login successful");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center bg-white p-0">
      <div className="row w-100 m-0">
        <div className="col-md-6 d-flex align-items-center justify-content-center p-5 order-2 order-md-1">
          <div style={{ maxWidth: "400px", width: "100%" }}>
            <h2
              className="fw-bold mb-5 text-center"
              style={{ color: "#0F172A" }}
            >
              Sign in to your account
            </h2>

            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="form-label fw-semibold small">Email</label>
                <input
                  required
                  type="text"
                  className="form-control py-2 border-secondary-subtle"
                  placeholder="Username or Email ID"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="mb-5">
                <label className="form-label fw-semibold small">Password</label>
                <input
                  required
                  type="password"
                  className="form-control py-2 border-secondary-subtle"
                  placeholder="Enter Password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      password: e.target.value,
                    })
                  }
                />
              </div>

              <button
                type="submit"
                className="btn btn-dark w-auto px-4 py-2 d-flex align-items-center gap-2 rounded-2 mb-4"
                style={{ backgroundColor: "#0F172A" }}
              >
                Sign In <FaArrowRight size={14} />
              </button>

              <div className="text-center position-relative my-5">
                <hr className="text-secondary" />
                <span
                  className="position-absolute top-50 start-50 translate-middle bg-white px-3 small text-muted"
                  style={{ fontSize: "0.8rem" }}
                >
                  Sign in with
                </span>
              </div>

              <div className="row g-2">
                <div className="col-4">
                  <button
                    type="button"
                    className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2 small py-2"
                    style={{ color: "#0866FF" }}
                  >
                    <FaFacebook /> Facebook
                  </button>
                </div>

                <div className="col-4">
                  <button
                    type="button"
                    className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2 small py-2"
                    style={{ color: "#EA4335" }}
                  >
                    <FaGoogle /> Google
                  </button>
                </div>

                <div className="col-4">
                  <button
                    type="button"
                    className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center gap-2 small py-2"
                    style={{ color: "#4a92bf" }}
                  >
                    <FaMicrosoft className="text-info" /> Microsoft
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="col-md-6 d-none d-md-block p-0 order-1 order-md-2">
          <img
            src={loginImg}
            alt="Sign in workspace"
            className="img-fluid vh-100 w-100 shadow-lg"
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;