import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Footer() {
  return (
    <Navbar style={{ backgroundColor: '#001f3f' }} data-bs-theme="dark" className="mt-auto py-3">
      <Container className="d-flex flex-column justify-content-center align-items-center text-white">
        <span>© {new Date().getFullYear()} My Website. All rights reserved.</span>
        <span> contact@mywebsite.com |  +91 98765 43210</span>
      </Container>
    </Navbar>
  )
}

export default Footer;
