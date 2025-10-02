import mongoose from 'mongoose'
import bcrypt from 'bcryptjs';

const userSchema = mongoose.Schema({
  name:{
      type:String,
      required:[true,'please add name']
  },
  email:{
      type:String,
      required:[true, 'please add email'],
      unique:true,
      trim:true,
      match:[
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,"please enter valid email"
      ]
  },
  password:{
    type:String,
    required:[true,"please add password"],
    minLength:[6, "password must be of 6 character"],
    // maxLength:[20, "password length upto 20 character"]
  },
  address:{
    type:String,
    required:[true,"please add address"]
  },
  role:{
    type:String,
    default:"customer",
    enum:["customer","admin"]
  },
  isVerified: {
  type: Boolean,
  default: false
}
},{timestamps:true})

  userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
      return next()
    }
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(this.password, salt)
    this.password = hashedPassword
  })  

const User = mongoose.model("User",userSchema); 
export default User;