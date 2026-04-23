import axios from 'axios';
import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';

function AddProduct() {
  const navigate = useNavigate();
  const [Name,setName]=useState('')
  const [Price,setPrice]=useState('')
  const [Category,setCategory]=useState('')
  const [Stock,setStock]=useState('')
  
// console.log(Name);

  const registeruser=async(e)=>{
    e.preventDefault(); 
    try {
       const body={Name,Price,Category,Stock}
      console.log(body);
      
    const request= await axios.post('http://localhost:5000/AddProduct',body)
    console.log(request);
    
    alert(request.data.Message)
    navigate('/')
    } catch (error) {
      console.log(`error`);
      
    }
    
  }

  return (
    <div>
        <h3>Add Product</h3>
        <Form onSubmit={registeruser} className='form'>
      <Form.Group className="mb-3" >
        <Form.Label>Product name</Form.Label>
        <Form.Control type="text" placeholder="" onChange={(e)=>{setName(e.target.value)}}/>
      </Form.Group>

     <Form.Group className="mb-3" >
        <Form.Label>Price</Form.Label>
        <Form.Control type="text" placeholder="" onChange={(e)=>{setPrice(e.target.value)}}/>
      </Form.Group>

<Form.Group className="mb-3" >
        <Form.Label>Category</Form.Label>
        <Form.Control type="text" placeholder=""onChange={(e)=>{setCategory(e.target.value)}} />
      </Form.Group>

<Form.Group className="mb-3" >
        <Form.Label>Stock</Form.Label>
        <Form.Control type="text" placeholder="" onChange={(e)=>{setStock(e.target.value)}}/>
      </Form.Group>

      <Button variant="primary" type="Submit" >
        Save
      </Button>

    </Form>
    </div>
  )
}

export default AddProduct