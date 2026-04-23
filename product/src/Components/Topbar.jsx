import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function Topbar() {
  return (
    <>
    <Navbar expand="lg"  bg="dark" variant='dark' >
      <Container>
        <Navbar.Brand  href="#home" className='navbar' style={{color:'white'}}  as={Link} to="/">PRODUCT MANAGEMENT</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
       <Link to = {'/add'}>
          <Button className='button1' variant="secondary">Add Product</Button>
      </Link>
        
      </Container>
    </Navbar>
    </>
  )
}

export default Topbar