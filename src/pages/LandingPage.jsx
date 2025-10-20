import React from "react";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button"; 
import { Link } from "react-router-dom";
import Stack from '@mui/material/Stack';
import  Box  from "@mui/material/Box";

function Dashboard() {
  return (
    <div>
      <div
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1661558817369-dbc33ce2fef3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MXx8am9iJTIwaW50ZXJ2aWV3fGVufDB8fDB8fA%3D%3D&w=1000&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Card
          style={{
            width: "18rem",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            color: "white",
            borderRadius: "1rem",
            backdropFilter: "blur(8px)",
            boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
          }}
        >
          <Card.Body className="text-center">
            <Card.Title className="fs-2 fw-bold text-dark">
              Welcome to Resume Builder
            </Card.Title>
            <Card.Text className="mt-3 text-dark">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro ab facere sed dolores cupiditate omnis necessitatibus earum possimus numquam amet! Iure molestias, neque et corrupti maiores eaque voluptates nesciunt! Repellat!
            </Card.Text>
            <Link to={"./resume"}>
              <Button variant="primary" className="mt-3" style={{ backgroundColor: '#001f3f' }} >
                Make your Resume
              </Button>
            </Link>
          </Card.Body>
        </Card>
      </div>

      <div style={{ backgroundColor: "#fff", minHeight: "50vh" }}>
        <Container className="py-5">
          <h2 className="text-center mb-5 fw-bold">Tools</h2>
          <Row className="align-items-center">
            <Col md={6}>
              <div className="mb-4">
                <h4 className="fw-bold">Resume</h4>
                <p>Create unlimited new resumes and easily edit them afterwards.</p>
              </div>
              <div className="mb-4">
                <h4 className="fw-bold">Cover Letters</h4>
                <p>Easily write professional cover letters.</p>
              </div>
              <div className="mb-4">
                <h4 className="fw-bold">Jobs</h4>
                <p>Automatically receive new and relevant job postings.</p>
              </div>
              <div className="mb-4">
                <h4 className="fw-bold">Applications</h4>
                <p>
                  Effortlessly manage and track your job applications in an organized manner.
                </p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <img
                src="https://www.pngplay.com/wp-content/uploads/12/CV-Resume-Transparent-Image.png"
                alt="Resume"
                style={{
                  width: "250px",
                  borderRadius: "6px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                }}
              />
            </Col>
          </Row>
        </Container>
      </div>
      <div style={{
        backgroundImage:
          "url('https://wallpapers.com/images/hd/interview-pictures-3000-x-1687-zt47bewo1yg4oms9.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
          backgroundAttachment: "fixed",
        minHeight: "1000px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      </div>
      <div>
      
<Stack
  direction="row"
  spacing={3}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}
>

     <Box>
    <h3 >Trusted by professionals world wide</h3>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla qui voluptatibus adipisci illum architecto iste culpa neque eum, impedit harum non facere ratione, sequi sunt placeat! Repellat reprehenderit aut hic?
    Maxime esse non veniam tenetur cum corrupti hic quas, soluta optio voluptatem nisi facere voluptate blanditiis, iusto debitis? Error unde quia hic perspiciatis quod iste asperiores nostrum harum dolor! Distinctio.
    Illum iusto quod quas quo autem unde id at exercitationem excepturi maiores, quae rerum, fugiat inventore, voluptatibus libero provident. Quidem voluptates minus suscipit similique, facilis iusto quaerat sunt omnis ex.</p>
  </Box>
        <Box>


     
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}
>

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        
      </Stack>
       
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}
>

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        
      </Stack>
 
<Stack
  direction="row"
  spacing={2}
  sx={{
    justifyContent: "space-around",
    alignItems: "center",
  }}
>

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />
        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        <img src="https://i.pinimg.com/originals/2e/3e/fd/2e3efdc0486a8858f9e0471eee3f68e5.jpg" alt="" width={'150px'} />

        
      </Stack>

  </Box>
 
      </Stack>
   


        

      </div>
    </div>
  );
}

export default Dashboard;
