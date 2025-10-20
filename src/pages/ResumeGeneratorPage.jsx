import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { GrDocumentDownload } from 'react-icons/gr'
import { BsFiles } from 'react-icons/bs'
import { Link } from "react-router-dom";


function ResumeGeneratorPage() {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-5">Create a job-Winning Resume in minutes</h2>
      <Row className="justify-content-center">
      
        <Col md={5}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <Card.Title><BsFiles /></Card.Title>
              <Card.Title>Add your information</Card.Title>
              <Card.Text>Add a pre-written example to each section</Card.Text>
              <Card.Text>Step 1</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        
        <Col md={5}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <Card.Title><GrDocumentDownload /></Card.Title>
              <Card.Title>Download your Resume</Card.Title>
              <Card.Text>Download and start applying</Card.Text>
              <Card.Text>Step 2</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    
      <Row className="justify-content-center mt-4">
        <Col md={3} className="text-center">
          <Link to={"/form"}>
            <Button variant="primary" size="lg">
              Let's start
            </Button>
          </Link>
        </Col>
      </Row>
    </Container>
  );
}

export default ResumeGeneratorPage;
