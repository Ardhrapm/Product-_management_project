import React, { useEffect, useState } from 'react'
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import { Form, Link } from 'react-router-dom';
import axios from 'axios';
import { Container } from 'react-bootstrap';

function ProductTable() {
  const [productdata,setproductdata]=useState([])
  const [search,setsearch] = useState('')

  const filteredData = productdata.filter((p) =>
  p.Name?.toLowerCase().includes(search.toLowerCase())
)

  const getproduct= async()=>{
    const result = await axios.get('http://localhost:5000/viewProduct')
    console.log(result);
    setproductdata(result.data.data)
  } 

  const deleteproduct=async(id)=>{
    console.log('deleteeeeeeeeeeeee');
    
    const response = await axios.delete(`http://localhost:5000/DeleteProduct/${id}`)
    console.log(response)
    getproduct()
  }
useEffect(()=>{
    getproduct()
  },[])
  console.log(productdata)

  return (
    <>
   <input
  type="text"
  placeholder=" Search product..."
  value={search}
  onChange={(e) => setsearch(e.target.value)}
  className="form-control mb-3"
/>
    {/* <input type="text" placeholder='Search by name' value={search} onChange={(e)=>setsearch(e.target.value)}
    style={{ marginBottom: "10px", padding: "5px", width: "200px" ,border:"1px solid black" , borderRadius:"10px",backgroundColor:"pink"}} />
 */}

    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Index</th>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Actions</th>


        </tr>
      </thead>
      <tbody>
        {filteredData.map((p,index)=>
        <tr key={p._id}>
          <td>{index+1}</td>
          <td> {p.Name} </td>
          <td> {p.Price} </td>
          <td>{p.Category}</td>
          <td>{p.Stock}</td>

          <td> <Link to = {`/edit/${p._id}`}>
           <Button variant="info"className='me-4'>Edit</Button>

          </Link>
           <Button variant="danger" onClick={(e)=>{deleteproduct(p._id)}}>Delete</Button>
          </td>

        </tr>
        )}
        
        
      </tbody>
    </Table>
    
    </>
  )
}

export default ProductTable