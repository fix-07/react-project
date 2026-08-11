import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import './App.css';

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home" className="app-navbar-brand">
              My React App
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
              <Nav className="app-nav">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#features">Features</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="app-container">
          <h1 className="app-heading">Welcome to My First React Project</h1>

          <Row className="app-cards-row">
            <Col md={4}>
              <Card className="app-card">
                <Card.Img
                  variant="top"
                  src="https://placehold.co/600x400/0d6efd/ffffff?text=Card+One"
                />
                <Card.Body>
                  <Card.Title className="app-card-title">Card One</Card.Title>
                  <Card.Text className="app-card-text">
                    This is the first card built with react-bootstrap. It shows an
                    image, a title, some text and a button.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="app-card">
                <Card.Img
                  variant="top"
                  src="https://placehold.co/600x400/198754/ffffff?text=Card+Two"
                />
                <Card.Body>
                  <Card.Title className="app-card-title">Card Two</Card.Title>
                  <Card.Text className="app-card-text">
                    This is the second card. React-bootstrap components are just
                    React components, so they take props like any other.
                  </Card.Text>
                  <Button variant="success">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="app-card">
                <Card.Img
                  variant="top"
                  src="https://placehold.co/600x400/dc3545/ffffff?text=Card+Three"
                />
                <Card.Body>
                  <Card.Title className="app-card-title">Card Three</Card.Title>
                  <Card.Text className="app-card-text">
                    This is the third card. All three are laid out in a responsive
                    grid using Row and Col.
                  </Card.Text>
                  <Button variant="danger">Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
