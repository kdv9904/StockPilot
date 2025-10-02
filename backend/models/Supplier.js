import mongoose from 'mongoose'

const supplierSchema = mongoose.Schema({
  name: {
        type: String,
        required: [true, 'Please add supplier name']
    },
    email: {
            type: String,
            required: [true, 'Please add supplier email']
    },
    phone: {
            type: String,
            required: [true, 'Please add supplier phone number']
    },
    address: {
            type: String,
            required: [true, 'Please add supplier address']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
},{
  timestamps: true
})

const Supplier = mongoose.model('Supplier', supplierSchema)
export default Supplier;