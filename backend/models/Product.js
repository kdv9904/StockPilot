import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  stock: Number,
  category:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier'
  }
}, { timestamps: true });
const Product = mongoose.model('Product', productSchema);
export default Product;