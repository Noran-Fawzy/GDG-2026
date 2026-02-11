import React, { useState } from "react";
import {
  FaArrowRight,
  FaFacebook,
  FaGoogle,
  FaMicrosoft,
} from "react-icons/fa";
import signupImg from "../../assets/signup.jpg";
import "./SignUp.css";

const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    alert("Account created successfully");
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center bg-white">
      <div className="row w-100">
        <div className="col-md-6 d-none d-md-block p-0">
          <img
            src={signupImg}
            alt="Sign up workspace"
            className="img-fluid vh-100 w-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        <div className="col-md-6 d-flex align-items-center justify-content-center p-5">
          <div style={{ maxWidth: "500px", width: "100%" }}>
            <h2
              className="fw-bold mb-4 text-center"
              style={{ color: "#0F172A" }}
            >
              Create Your Account
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="row mb-3">
                <div className="col">
                  <label
                    className="form-label fw-semibold small"
                    style={{ color: "#0F172A" }}
                  >
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    className="form-control py-2"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                  />
                </div>

                <div className="col">
                  <label className="form-label d-none d-md-block">&nbsp;</label>
                  <input
                    required
                    type="text"
                    className="form-control py-2"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="mb-3">
                <label
                  className="form-label fw-semibold small"
                  style={{ color: "#0F172A" }}
                >
                  Username
                </label>
                <input
                  required
                  type="text"
                  className="form-control py-2"
                  placeholder="Username"
                  value={formData.username}
                  onChange={(e) =>
                    setFormData({ ...formData, username: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label
                  className="form-label fw-semibold small"
                  style={{ color: "#0F172A" }}
                >
                  Email
                </label>
                <input
                  required
                  type="email"
                  className="form-control py-2"
                  placeholder="Email ID"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="row mb-4">
                <div className="col">
                  <label
                    className="form-label fw-semibold small"
                    style={{ color: "#0F172A" }}
                  >
                    Password
                  </label>
                  <input
                    required
                    type="password"
                    className="form-control py-2"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                  />
                </div>

                <div className="col">
                  <label
                    className="form-label fw-semibold small"
                    style={{ color: "#0F172A" }}
                  >
                    Confirm Password
                  </label>
                  <input
                    required
                    type="password"
                    className="form-control py-2"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-dark w-auto px-4 py-2 d-flex align-items-center gap-2 rounded-2 mb-4"
                style={{ backgroundColor: "#0F172A" }}
              >
                Create Account <FaArrowRight size={14} />
              </button>

              <div className="text-center position-relative my-4">
                <hr />
                <span className="position-absolute top-50 start-50 translate-middle bg-white px-3 small text-muted">
                  Sign up with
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
      </div>
    </div>
  );
};

export default SignUp;