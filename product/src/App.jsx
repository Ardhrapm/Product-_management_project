import React from 'react'
import Topbar from './Components/Topbar'
import ProductTable from './Components/ProductTable'
import EditProduct from './Components/EditProduct'
import AddProduct from './Components/AddProduct'
import { Route, Routes } from 'react-router-dom'


function App() {
  return (
    <div>
      <Topbar/>
      <Routes>
        <Route path='/add' element={<AddProduct/>} />
        <Route path='/' element={<ProductTable/>} />
        <Route path='/edit/:id'  element = {<EditProduct/>}/>

      </Routes>


      {/* <Topbar/>
      <ProductTable/>
      <EditProduct/>
      <AddProduct/> */}


    </div>
  )
}

export default App