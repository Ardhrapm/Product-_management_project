import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate, useParams } from 'react-router-dom';

function EditProduct() {
  const {id}=useParams();
  const navigate=useNavigate();

  const [Name,setName]=useState('');
  const [Price,setPrice]=useState('');
  const [Category,setCategory]=useState('');
  const [Stock,setStock]=useState('');

   const getuser = async () => {
    try {
      const view = await axios.get(`http://localhost:5000/getProduct/${id}`);
      
      const data = view.data.data;

      setName(data.Name);
      setPrice(data.Price);
      setCategory(data.Category);
      setStock(data.Stock);
      



    } catch (error) {
      console.log("Error fetching user:", error);
    }
  };

  // ✅ UPDATE employee
  const updatedata = async (e) => {
    e.preventDefault();

    const body = { Name,Price,Category,Stock};

    console.log("Sending data:", body);

    try {
      const response = await axios.put(
        `http://localhost:5000/updateProduct/${id}`,
        body
      );

      console.log("Updated:", response.data);

      // ✅ optional redirect after update
      navigate('/');

    } catch (error) {
      console.log("Update error:", error);
    }
  };

  useEffect(() => {
    getuser();
  }, []);






  
  return (
    <div> 
        <h3>Edit product Details</h3>
        <Form onSubmit={updatedata} className='form'>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product name</Form.Label>
        <Form.Control
         type="text" 
         value={Name} 
         onChange={(e) => setName(e.target.value)}/>
      </Form.Group>

     <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Price</Form.Label>
        <Form.Control 
         type="text" 
         value={Price} 
         onChange={(e) => setPrice(e.target.value)}/>
      </Form.Group>

<Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Category</Form.Label>
        <Form.Control 
         type="text" 
         value={Category} 
         onChange={(e) => setCategory(e.target.value)}/> 
      </Form.Group>

<Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Stock</Form.Label>
        <Form.Control 
        type="text"
         value={Stock} 
         onChange={(e) => setStock(e.target.value)}/>  
      </Form.Group>

      <Button variant="primary" type="submit">
        Submit
      </Button>

    </Form></div>
  )
}

export default EditProduct