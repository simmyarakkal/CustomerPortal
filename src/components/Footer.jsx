import React from 'react'
import Nav from 'react-bootstrap/Nav';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
function Footer() {

  return (
    <div>
      <Card className="text-center" >
        <Card.Header style={{ backgroundColor: "#bfd118", color: "white" }}>Customer Portal</Card.Header>
        <Card.Body>
          <Card.Title>Register Your Details </Card.Title>
          <Card.Text>
            Details Can be Add  on Clicking  below.
          </Card.Text>
          <Button variant="primary"> <Link to={"/registration"} style={{ textDecoration: "none", color: "white" }}  >Registration</Link></Button>
        </Card.Body>
        <Card.Footer style={{ backgroundColor: "#bfd118", color: "white" }}  >© 2026 Copyright: customerportal.com</Card.Footer>
      </Card>
    </div>
  )
}

export default Footer