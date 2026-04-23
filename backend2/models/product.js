import { Schema } from "mongoose"
import mongoose from "mongoose"

const product = new Schema({
    Name:{type:String, required:true},
    Price:{type:String, required:true},
    Category:{type:String, required:true},
    Stock:{type:String, required:true}

})
const ProductModel=mongoose.model('ProductModel',product)
export default ProductModel;
