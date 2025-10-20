import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Tooltip from '@mui/material/Tooltip';

function Header() {
  return (
    <div>
      <Navbar expand="lg" style={{ backgroundColor: '#001f3f' }} data-bs-theme="dark">
        <Container fluid>
          <Navbar.Brand href="#home">rBuild</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Tooltip title="This site help you build you a resume by step by step">
            <Nav className="ms-auto pe-3">
              <Nav.Link href="#about">About Us</Nav.Link>
            </Nav>
            </Tooltip>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
