import React from "react";
import "./Home.css";
import teacherLesson from "../../assets/teacher-lesson.png";
import { Link } from "react-router-dom";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import instructorCta from "../../assets/instructor-cta.png";
import studentCta from "../../assets/student-cta.png";

const Home = ({ addToCart }) => {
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
        courses: 12,
        image:
          "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg?s=2048x2048&w=is&k=20&c=uEaEqFvI74GpTWzcRCiDMR3qWqS2qVzKQREVBgmcxao=",
      },
      {
        id: 2,
        name: "Kristin Watson",
        jobTitle: "Frontend Developer",
        rating: 4.7,
        students: 2800,
        courses: 8,
        image:
          "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg?s=2048x2048&w=is&k=20&c=uEaEqFvI74GpTWzcRCiDMR3qWqS2qVzKQREVBgmcxao=",
      },
      {
        id: 3,
        name: "Cameron Williamson",
        jobTitle: "Fullstack Developer",
        rating: 4.9,
        students: 5000,
        courses: 15,
        image:
          "https://media.istockphoto.com/id/1364917563/photo/businessman-smiling-with-arms-crossed-on-white-background.jpg?s=2048x2048&w=is&k=20&c=uEaEqFvI74GpTWzcRCiDMR3qWqS2qVzKQREVBgmcxao=",
      },
    ],
    testimonials: [
      {
        id: 1,
        name: "Jane Doe",
        job: "Designer",
        comment:
          "This course was amazing. I learned so much and the explanation was very clear.",
        rating: 5,
        image:
          "https://media.istockphoto.com/id/505653911/photo/hes-the-modern-man.jpg?s=2048x2048&w=is&k=20&c=thm4FBXMCnuTpW-4IPar_x93dWjMm4cUKuEHoVB2DcY=",
      },
      {
        id: 2,
        name: "John Smith",
        job: "Developer",
        comment: "Very practical content and easy to follow for beginners.",
        rating: 4,
        image:
          "https://media.istockphoto.com/id/505653911/photo/hes-the-modern-man.jpg?s=2048x2048&w=is&k=20&c=thm4FBXMCnuTpW-4IPar_x93dWjMm4cUKuEHoVB2DcY=",
      },
      {
        id: 3,
        name: "Michael Brown",
        job: "Backend Developer",
        comment: "Helped me understand API structure and clean architecture.",
        rating: 5,
        image:
          "https://media.istockphoto.com/id/505653911/photo/hes-the-modern-man.jpg?s=2048x2048&w=is&k=20&c=thm4FBXMCnuTpW-4IPar_x93dWjMm4cUKuEHoVB2DcY=",
      },
      {
        id: 4,
        name: "David Lee",
        job: "Student",
        comment: "The mentor explains complex topics in a simple way.",
        rating: 4,
        image:
          "https://media.istockphoto.com/id/505653911/photo/hes-the-modern-man.jpg?s=2048x2048&w=is&k=20&c=thm4FBXMCnuTpW-4IPar_x93dWjMm4cUKuEHoVB2DcY=",
      },
    ],
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 text-start">
              <h1
                className="display-5 fw-bold mb-3"
                style={{ color: "#0F172A" }}
              >
                Unlock Your Potential with Byway
              </h1>
              <p className="lead mb-4" style={{ color: "#334155" }}>
                Welcome to Byway, where learning knows no bounds. We believe
                that education is the key to personal and professional growth.
              </p>
              <Link to="/category">
                <button
                  className="btn btn-lg"
                  style={{ backgroundColor: "#3B82F6", color: "#FFFFFF" }}
                >
                  Start your instructor journey
                </button>
              </Link>
            </div>
            <div className="col-md-6">
              <img
                src={teacherLesson}
                className="img-fluid rounded-3"
                alt="Hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Top Courses Section with Swiper Slider */}
      <section className="py-5">
        <div className="container text-start">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold" style={{ color: "#0F172A" }}>
              Top Courses
            </h3>

            <div className="d-flex align-items-center gap-3">
              <Link
                to="/category"
                className="text-decoration-none fw-bold"
                style={{ color: "#3B82F6" }}
              >
                See All
              </Link>

              <div className="d-flex gap-2">
                <button
                  className="prev-course border-0 rounded-2 p-2"
                  style={{
                    backgroundColor: "#94A3B8",
                    color: "#fff",
                  }}
                >
                  <FaChevronLeft size={12} />
                </button>
                <button
                  className="next-course border-0 rounded-2 p-2"
                  style={{
                    backgroundColor: "#94A3B8",
                    color: "#fff",
                  }}
                >
                  <FaChevronRight size={12} />
                </button>
              </div>
            </div>
          </div>

          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{ prevEl: ".prev-course", nextEl: ".next-course" }}
            breakpoints={{
              576: { slidesPerView: 2 },
              992: { slidesPerView: 3 },
              1200: { slidesPerView: 4 },
            }}
          >
            {apiData.courses.map((course) => (
              <SwiperSlide key={course.id}>
                <div className="card h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                  <img
                    src={course.image}
                    className="card-img-top"
                    alt={course.title}
                    style={{
                      height: "160px",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                    onClick={() => addToCart(course)}
                  />
                  <div className="card-body p-3 text-start">
                    <h6
                      className="fw-bold mb-1"
                      style={{ color: "#0F172A", minHeight: "40px" }}
                    >
                      {course.title}
                    </h6>
                    <p className="small text-muted mb-2">By {course.mentor}</p>

                    <div className="d-flex align-items-center gap-1 mb-2">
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
                      <span
                        className="small fw-bold ms-1"
                        style={{ color: "#475569" }}
                      >
                        ({course.students.toLocaleString()})
                      </span>
                    </div>

                    <p className="small text-muted mb-3">
                      {course.chapters} Chapters • Beginner
                    </p>
                    <h5 className="fw-bold mb-0" style={{ color: "#0F172A" }}>
                      ${course.price}
                    </h5>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Top Instructors Section */}
      <section className="py-5 bg-white">
        <div className="container text-start">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">Top Instructors</h3>
            <Link
              to="/category"
              className="text-decoration-none fw-bold"
              style={{ color: "#3B82F6" }}
            >
              See All
            </Link>
          </div>
          <div className="row">
            {apiData.mentors.map((mentor) => (
              <div key={mentor.id} className="col-md-3 mb-4">
                <div className="card h-100 border shadow-sm p-3 text-center rounded-4">
                  <img
                    src={mentor.image}
                    className="rounded-3 mb-3"
                    alt={mentor.name}
                    style={{
                      objectFit: "cover",
                      height: "180px",
                      width: "100%",
                    }}
                  />
                  <h6 className="fw-bold mb-1">{mentor.name}</h6>
                  <p className="small text-muted mb-2">{mentor.jobTitle}</p>
                  <hr className="my-2" />
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <div className="d-flex align-items-center gap-1">
                      <FaStar color="#EAB308" size={14} />
                      <span className="fw-bold small">{mentor.rating}</span>
                    </div>
                    <span className="small text-muted fw-medium">
                      {mentor.students.toLocaleString()} Students
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-5" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="container text-start">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">What Our Customers Say About Us</h3>
            <div className="d-flex gap-2">
              <button
                className="prev-btn border-0 rounded-2 p-2"
                style={{ backgroundColor: "#94A3B8", color: "#fff" }}
              >
                <FaChevronLeft />
              </button>
              <button
                className="next-btn border-0 rounded-2 p-2"
                style={{ backgroundColor: "#94A3B8", color: "#fff" }}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{ prevEl: ".prev-btn", nextEl: ".next-btn" }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {apiData.testimonials.map((testi) => (
              <SwiperSlide key={testi.id}>
                <div className="card p-4 border shadow-sm rounded-4 h-100">
                  <span
                    className="display-4 fw-bold mb-2"
                    style={{ color: "#3B82F6", lineHeight: "1" }}
                  >
                    “
                  </span>
                  <p
                    className="text-muted mb-4"
                    style={{ fontSize: "0.95rem" }}
                  >
                    {testi.comment}
                  </p>
                  <div className="d-flex align-items-center mt-auto">
                    <img
                      src={testi.image}
                      className="rounded-circle me-3"
                      width="50"
                      height="50"
                      alt={testi.name}
                    />
                    <div>
                      <h6 className="mb-0 fw-bold">{testi.name}</h6>
                      <small className="text-muted">{testi.job}</small>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Become an Instructor Section */}
      <section className="container py-5">
        <div className="row align-items-center mb-5 py-4">
          <div className="col-md-5 text-center">
            <div className="position-relative d-inline-block">
              <div
                className="rounded-circle position-absolute top-50 start-50 translate-middle"
                style={{
                  width: "300px",
                  height: "300px",
                  backgroundColor: "#93C5FD",
                  zIndex: -1,
                }}
              ></div>
              <img
                src={instructorCta}
                alt="Instructor"
                className="img-fluid"
                style={{ maxWidth: "350px" }}
              />
            </div>
          </div>
          <div className="col-md-6 offset-md-1 text-start">
            <h2 className="fw-bold mb-3" style={{ color: "#0F172A" }}>
              Become an Instructor
            </h2>
            <p className="text-muted mb-4 fs-5">
              Instructors from around the world teach millions of students on
              Byway.
              <br />
              We provide the tools and skills to teach what you love.
            </p>

            <Link to="/category" style={{ textDecoration: "none" }}>
              <button
                className="btn btn-dark btn-lg px-4 py-2 d-flex align-items-center gap-2 rounded-2"
                style={{ backgroundColor: "#0F172A" }}
              >
                Start Your Instructor Journey <FaArrowRight size={14} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Transform Your Life Section */}
      <section className="container py-5 mt-5">
        <div className="row align-items-center flex-row-reverse">
          <div className="col-md-6 text-center position-relative">
            <div className="position-relative d-inline-block">
              <div
                className="position-absolute top-50 start-50 translate-middle"
                style={{
                  width: "100%",
                  height: "85%",
                  zIndex: -1,
                  borderRadius: "20px",
                }}
              ></div>
              <img
                src={studentCta}
                alt="Student with laptop"
                className="img-fluid position-relative"
                style={{ zIndex: 1, marginTop: "-20px" }}
              />
            </div>
          </div>
          <div className="col-md-6 text-start">
            <h2
              className="fw-bold mb-4"
              style={{ color: "#0F172A", fontSize: "2.5rem" }}
            >
              Transform your life <br /> through education
            </h2>
            <p
              className="text-muted mb-5 fs-5"
              style={{ maxWidth: "500px", lineHeight: "1.6" }}
            >
              Learners around the world are launching new careers, advancing in
              their fields, and enriching their lives.
            </p>
            <Link to="/cart" style={{ textDecoration: "none" }}>
              <button
                className="btn text-white px-4 py-3 d-flex align-items-center gap-3 border-0 rounded-2"
                style={{
                  backgroundColor: "#0F172A",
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
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;