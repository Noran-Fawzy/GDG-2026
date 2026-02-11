import React from "react";
import { Container, Row, Col, Card, Button, ListGroup } from "react-bootstrap";
import { FaStar } from "react-icons/fa";
import courseIMg from "../../assets/course.png";
import "./Cart.css";

const ShoppingCart = ({ cartItems, removeFromCart }) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);
  const discount = 10;
  const tax = 0.07 * totalPrice;
  const finalPrice = totalPrice - discount + tax;

  return (
    <Container className="py-5 text-start">
      <nav className="small mb-4">
        <span className="text-muted">Categories &gt; Details &gt; </span>
        <span className="text-primary fw-bold">Shopping Cart</span>
      </nav>

      <h2 className="fw-bold mb-4">Shopping Cart</h2>
      <p className="text-muted mb-4">{cartItems.length} Course in cart</p>

      <Row>
        <Col lg={8}>
          {cartItems.map((item) => (
            <Card key={item.id} className="mb-3 border-light shadow-sm p-3">
              <Row className="align-items-center">
                <Col md={3}>
                  <img
                    src={courseIMg}
                    alt="course"
                    className="img-fluid rounded"
                  />
                </Col>
                <Col md={6}>
                  <h6 className="fw-bold mb-1">{item.title}</h6>
                  <p className="small text-muted mb-1">
                    By {item.mentor || item.instructor}
                  </p>
                  <div className="d-flex align-items-center gap-1 mb-2">
                    <span className="text-warning fw-bold small">
                      {item.rating}
                    </span>
                    <div className="text-warning small">
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div>
                  </div>
                  <Button
                    variant="link"
                    className="p-0 text-danger text-decoration-none small fw-bold"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </Button>
                </Col>
                <Col md={3} className="text-end">
                  <h5 className="fw-bold">${item.price.toFixed(2)}</h5>
                </Col>
              </Row>
            </Card>
          ))}
          {cartItems.length === 0 && (
            <p className="text-muted">Your cart is empty.</p>
          )}
        </Col>

        <Col lg={4}>
          <Card className="p-4 border-light shadow-sm bg-light">
            <h5 className="fw-bold mb-4">Order Details</h5>
            <ListGroup variant="flush" className="bg-transparent">
              <ListGroup.Item className="d-flex justify-content-between bg-transparent px-0 border-0">
                <span className="text-muted">Price</span>
                <span className="fw-bold">${totalPrice.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between bg-transparent px-0 border-0">
                <span className="text-muted">Discount</span>
                <span className="fw-bold">-${discount.toFixed(2)}</span>
              </ListGroup.Item>
              <ListGroup.Item className="d-flex justify-content-between bg-transparent px-0 border-0 mb-3">
                <span className="text-muted">Tax</span>
                <span className="fw-bold">${tax.toFixed(2)}</span>
              </ListGroup.Item>
              <hr />
              <ListGroup.Item className="d-flex justify-content-between bg-transparent px-0 border-0 mt-2 mb-4">
                <h5 className="fw-bold">Total</h5>
                <h5 className="fw-bold">${finalPrice.toFixed(2)}</h5>
              </ListGroup.Item>
            </ListGroup>
            <Button
              variant="dark"
              className="w-100 py-3 fw-bold rounded-2 shadow-sm"
            >
              Proceed to Checkout
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ShoppingCart;