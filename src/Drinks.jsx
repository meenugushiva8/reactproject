// Drinks.jsx
import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Pagination } from "react-bootstrap";
import { useCart } from "./CartContext";
import "bootstrap/dist/css/bootstrap.min.css";

// ✅ Drinks Items
const drinkItems = [
  { id: 1, name: "Coca Cola", price: 49, img: "/images/coca cola.jpg" },
  { id: 2, name: "Mango Shake", price: 99, img: "/images/mango shake.jpg" },
  { id: 3, name: "Rose Milk", price: 79, img: "/images/rose milk.jpg" },
  { id: 4, name: "Cold Coffee", price: 129, img: "/images/cold coffee.jpg" },
  { id: 5, name: "Lassi", price: 89, img: "/images/lassi.jpg" },
  { id: 6, name: "Lemon Soda", price: 59, img: "/images/lemon soda.jpg" },
  { id: 7, name: "Orange Juice", price: 109, img: "/images/orange juice.jpg" },
  { id: 8, name: "Watermelon Juice", price: 99, img: "/images/watermelon juice.jpg" },
  { id: 9, name: "Pineapple Juice", price: 119, img: "/images/pineapple juice.jpg" },
  { id: 10, name: "Strawberry Shake", price: 139, img: "/images/strawberry shake.jpg" },
];

function Drinks() {
  const { addToCart } = useCart();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // ✅ Show 4 items per page

  // ✅ Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = drinkItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(drinkItems.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <Container className="py-4">
      <h1 className="text-center mb-4">🥤 Drinks Menu</h1>
      <Row>
        {currentItems.map((item) => (
          <Col key={item.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={item.img}
                alt={item.name}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>₹{item.price}</Card.Text>
                <Button
                  variant="success"
                  className="mt-auto"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ✅ Pagination */}
      <div className="d-flex justify-content-center mt-4">
        <Pagination>
          <Pagination.Prev
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          />
          {[...Array(totalPages)].map((_, index) => (
            <Pagination.Item
              key={index + 1}
              active={index + 1 === currentPage}
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}
          <Pagination.Next
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          />
        </Pagination>
      </div>
    </Container>
  );
}

export default Drinks;
