import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

export default function SiteNavbar() {
  return (
    <Navbar bg="light" expand="lg" className="mb-3">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>WEATHER</Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <LinkContainer to="/">
              <Nav.Link>Nyitó</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/cities">
              <Nav.Link>Városok</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/search">
              <Nav.Link>Keresés</Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
