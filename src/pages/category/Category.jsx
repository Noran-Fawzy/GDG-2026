import React, { useState } from "react";
import { FaStar, FaChevronDown } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom"; 


const Category = ({ addToCart }) => {
  const apiData = {
    courses: [
      {
        id: 1,
        title: "Beginner's Guide to Design",
        mentor: "Ronald Richards",
        rating: 4.5,
        students: 1200,
        price: 149.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Design",
        chapters: 12,
      },
      {
        id: 2,
        title: "UI/UX Fundamentals",
        mentor: "Kristin Watson",
        rating: 4.7,
        students: 980,
        price: 169.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Design",
        chapters: 10,
      },
      {
        id: 3,
        title: "React for Beginners",
        mentor: "Cameron Williamson",
        rating: 4.6,
        students: 2100,
        price: 199.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Development",
        chapters: 15,
      },
      {
        id: 4,
        title: "Advanced JavaScript",
        mentor: "Esther Howard",
        rating: 4.8,
        students: 3200,
        price: 219.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Development",
        chapters: 18,
      },
      {
        id: 5,
        title: "Node.js Crash Course",
        mentor: "Jacob Jones",
        rating: 4.4,
        students: 1500,
        price: 179.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Backend",
        chapters: 14,
      },
      {
        id: 6,
        title: "MongoDB for Beginners",
        mentor: "Devon Lane",
        rating: 4.3,
        students: 870,
        price: 129.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Backend",
        chapters: 9,
      },
      {
        id: 7,
        title: "Fullstack MERN Bootcamp",
        mentor: "Ronald Richards",
        rating: 4.9,
        students: 4100,
        price: 299.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Fullstack",
        chapters: 25,
      },
      {
        id: 8,
        title: "CSS Mastery",
        mentor: "Kristin Watson",
        rating: 4.5,
        students: 1400,
        price: 139.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Design",
        chapters: 11,
      },
      {
        id: 9,
        title: "TypeScript Essentials",
        mentor: "Cameron Williamson",
        rating: 4.6,
        students: 1750,
        price: 189.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Development",
        chapters: 13,
      },
      {
        id: 10,
        title: "API Design with Express",
        mentor: "Jacob Jones",
        rating: 4.4,
        students: 990,
        price: 159.9,
        image:
          "https://campustechnology.com/-/media/edu/campustechnology/2019-images/20191209online.jpg",
        category: "Backend",
        chapters: 12,
      },
    ],
    mentors: [
      {
        id: 1,
        name: "Ronald Richards",
        jobTitle: "UI/UX Designer",
        rating: 4.8,
        students: 3500,
        image:
          "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg?s=2048x2048&w=is&k=20&c=uEaEqFvI74GpTWzcRCiDMR3qWqS2qVzKQREVBgmcxao=",
      },
      {
        id: 2,
        name: "Kristin Watson",
        jobTitle: "Frontend Developer",
        rating: 4.7,
        students: 2800,
        image:
          "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg?s=2048x2048&w=is&k=20&c=uEaEqFvI74GpTWzcRCiDMR3qWqS2qVzKQREVBgmcxao=",
      },
      {
        id: 3,
        name: "Cameron Williamson",
        jobTitle: "Fullstack Developer",
        rating: 4.9,
        students: 5000,
        image:
          "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg?s=2048x2048&w=is&k=20&c=uEaEqFvI74GpTWzcRCiDMR3qWqS2qVzKQREVBgmcxao=",
      },
    ],
  };

  // (Pagination)
  const coursesPerPage = 9;
  const [currentPage, setCurrentPage] = useState(1);

  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = apiData.courses.slice(
    indexOfFirstCourse,
    indexOfLastCourse,
  );
  const totalPages = Math.ceil(apiData.courses.length / coursesPerPage);

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-start" style={{ color: "#0F172A" }}>
        Design Courses
      </h2>
      <h5 className="fw-bold mb-4 text-start" style={{ color: "#0F172A" }}>
        All Development Courses
      </h5>

      <div className="row">
        {/* Sidebar Filters */}
        <aside className="col-lg-3 d-none d-lg-block text-start">
          <div className="filter-section mb-4">
            <h6 className="fw-bold d-flex justify-content-between align-items-center mb-3">
              Rating <FaChevronDown size={12} />
            </h6>
            {[5, 4, 3, 2, 1].map((star) => (
              <div key={star} className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`star-${star}`}
                />
                <label
                  className="form-check-label small d-flex align-items-center"
                  htmlFor={`star-${star}`}
                >
                  {Array(star)
                    .fill()
                    .map((_, i) => (
                      <FaStar key={i} color="#EAB308" className="me-1" />
                    ))}
                  <span className="text-muted ms-1">({star})</span>
                </label>
              </div>
            ))}
          </div>

          <div className="filter-section mb-4 pt-3 border-top">
            <h6 className="fw-bold d-flex justify-content-between align-items-center mb-3">
              Price <FaChevronDown size={12} />
            </h6>
            {["Free", "Under $50", "$50-$100", "Above $100"].map((price) => (
              <div key={price} className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={price}
                />
                <label
                  className="form-check-label small text-muted"
                  htmlFor={price}
                >
                  {price}
                </label>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-4 text-start">
            <span className="text-muted small">
              Showing {indexOfFirstCourse + 1}-
              {Math.min(indexOfLastCourse, apiData.courses.length)} of{" "}
              {apiData.courses.length} results
            </span>
            <select className="form-select w-auto form-select-sm border-0 bg-light fw-bold">
              <option>Sort By: Relevance</option>
              <option>Price: Low to High</option>
            </select>
          </div>

          {/* Courses List */}
          <div className="row g-4">
            {currentCourses.map((course) => (
              <div key={course.id} className="col-md-6 col-xl-4 text-start">
                <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                  <img
                    src={course.image}
                    className="card-img-top"
                    alt={course.title}
                    style={{ height: "160px", objectFit: "cover" }}
                  />
                  <div className="card-body p-3 d-flex flex-column">
                    <h6
                      className="fw-bold mb-1"
                      style={{ fontSize: "0.9rem", color: "#0F172A" }}
                    >
                      {course.title}
                    </h6>
                    <p
                      className="text-muted mb-2"
                      style={{ fontSize: "0.75rem" }}
                    >
                      By {course.mentor}
                    </p>
                    <div className="d-flex align-items-center mb-2">
                      <div className="text-warning small me-2 d-flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            color={
                              i < Math.floor(course.rating)
                                ? "#EAB308"
                                : "#CBD5E1"
                            }
                          />
                        ))}
                      </div>
                      <span
                        className="text-muted"
                        style={{ fontSize: "0.7rem" }}
                      >
                        ({course.students.toLocaleString()})
                      </span>
                    </div>
                    <p
                      className="small text-muted mb-3"
                      style={{ fontSize: "0.7rem" }}
                    >
                      {course.chapters} Chapters • Beginner
                    </p>
                    <div className="mt-auto d-flex justify-content-between align-items-center">
                      <h5 className="fw-bold m-0" style={{ color: "#0F172A" }}>
                        ${course.price}
                      </h5>
                      {/*'addToCart' is defined but never used */}
                      <button
                        className="btn btn-primary btn-sm px-3 fw-bold"
                        onClick={() => addToCart(course)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <nav className="mt-5">
            <ul className="pagination justify-content-center">
              {Array.from({ length: totalPages }, (_, i) => (
                <li
                  key={i + 1}
                  className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                >
                  <button
                    className={`page-link border-0 rounded-circle mx-1 ${
                      currentPage === i + 1
                        ? "bg-primary text-white"
                        : "text-dark"
                    }`}
                    onClick={() => {
                      setCurrentPage(i + 1);
                      window.scrollTo(0, 0);
                    }}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <Link to="/cart" style={{ textDecoration: "none" }}>
            <button
              className="btn text-white px-4 py-3 d-flex align-items-center gap-3 border-0 rounded-2"
              style={{
                backgroundColor: "#0f202a",
                fontSize: "1rem",
                fontWeight: "500",
              }}
            >
              Checkout Courses
              <div
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "24px",
                  height: "24px",
                  backgroundColor: "#0F172A",
                  color: "#FFFFFF",
                }}
              >
                <FaArrowRight size={12} color="#FFFFFF" />
              </div>
            </button>
          </Link>

          {/* Popular Mentors */}
          <section className="py-5">
            <h3
              className="fw-bold mb-4 text-start"
              style={{ color: "#0F172A" }}
            >
              Popular Mentors
            </h3>
            <div className="row">
              {apiData.mentors.map((mentor) => (
                <div key={mentor.id} className="col-md-4 mb-4 text-start">
                  <div className="card h-100 border shadow-sm p-3 text-center rounded-4">
                    <img
                      src={mentor.image}
                      className="rounded-3 mb-3 mx-auto"
                      alt={mentor.name}
                      style={{
                        objectFit: "cover",
                        height: "150px",
                        width: "100%",
                      }}
                    />
                    <div className="card-body p-0">
                      <h6 className="fw-bold mb-1">{mentor.name}</h6>
                      <p className="small text-muted mb-3">{mentor.jobTitle}</p>
                      <hr className="my-2" />
                      <div className="d-flex justify-content-between align-items-center mt-2 px-1">
                        <div className="small d-flex align-items-center">
                          <FaStar color="#EAB308" size={14} />
                          <span className="fw-bold ms-1">{mentor.rating}</span>
                        </div>
                        <p
                          className="small mb-0 fw-medium"
                          style={{ fontSize: "0.75rem" }}
                        >
                          {mentor.students.toLocaleString()} Students
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Courses Section */}
          <section className="py-5 text-start">
            <h3 className="mb-4" style={{ color: "#0F172A" }}>
              Featured Courses
            </h3>
            <div className="row">
              {apiData.courses.slice(0, 4).map((course) => (
                <div key={course.id + "_featured"} className="col-md-3 mb-4">
                  <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                    <img
                      src={course.image}
                      className="card-img-top"
                      alt="Course"
                      style={{ height: "140px", objectFit: "cover" }}
                    />

                    <div className="card-body p-3">
                      <h6
                        className="fw-bold"
                        style={{ color: "#0F172A", fontSize: "0.85rem" }}
                      >
                        {course.title}
                      </h6>
                      <p
                        className="small mb-1 text-muted"
                        style={{ fontSize: "0.75rem" }}
                      >
                        By {course.mentor}
                      </p>
                      <div className="mb-2 d-flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            color={
                              i < Math.floor(course.rating)
                                ? "#EAB308"
                                : "#CBD5E1"
                            }
                            size={14}
                          />
                        ))}
                      </div>
                      <h6 className="fw-bold" style={{ color: "#0F172A" }}>
                        ${course.price}
                      </h6>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Category;