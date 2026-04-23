import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import ProductModel from "./models/product.js";


const app = express()
app.use(express.json())
app.use(cors({origin:'*'}))

mongoose.connect('mongodb://localhost:27017/mytest').then(()=>{console.log('connected to db')}).catch((error)=>{console.log('failed to connect db')})

const port=5000
app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`); // runs your backend on://2nd write this
    
})

app.post('/AddProduct',async (req,res)=>{ 
    //add employee,used to store employee data api call 
    console.log(req.body)                     
const {Name,Price,Category,Stock}=req.body //get data from frontend
try {
    const exist=await ProductModel.findOne({Name})
    if(exist){return res.status(400).json({message:'Product in stock'})}
    const newp=new ProductModel({Name,Price,Category,Stock})
    await newp.save()
    res.status(200).json({Message:'Product added successfully'})
} catch (error) {
    console.log(error);
    
    res.status(500).json({message:'server error'})
    
}

// console.log(name,"kkkkkkkkk");
// console.log(hobby,"kkkkkkkkk");   
})

app.get('/viewProduct',async (req,res)=>{ //view employee,used to get all employees
  try {
    const result = await ProductModel.find() //get data
    res.status(200).json({data:result})  //send data
    
  } catch (error) {
    res.status(500).json({message:'server error'})
    
  }
})

app.delete('/DeleteProduct/:id',async (req,res)=>{
    console.log(req.params.id);
    
    try{
        const data = await ProductModel.findByIdAndDelete(req.params.id)
        if(data){

        res.status(200).json({data})

        }
        res.status(404).json({message:`Product not found`})
    }
    catch (error) {
    res.status(500).json({message:'server error'})
    }
})

app.get('/getProduct/:id',async (req,res) =>{
    console.log(req.params.id);
    try{
        const data = await ProductModel.findById(req.params.id)
        // console.log(data);
        res.status(200).json({data})
        
        
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:'server error'})
    
}  
})

app.put('/updateProduct/:id',async(req,res)=>{
    
    // console.log(req);
    
    const id=req.params.id
    const {Name,Price,Category,Stock}=req.body
    try{
        const data=await ProductModel.findByIdAndUpdate(id,{Name,Price,Category,Stock})
        res.status(200).json({data,message:" edited succesfully"})
        
    }
        catch(error){
        console.log(error)
        res.status(500).json({message:'server error'})
    
}   
})