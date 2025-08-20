import mongoose  from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  verifyotp: {
    type: String,
    default: ''
  },
  verifyotpExpireAT : {type : Number ,default : 0},
  isAccountVerified : {type : Boolean ,default : false},
  resetotp  : {type : String ,default : ''},
  resetotpExpireAT : {type : Number ,default : 0},
})


//user model is created
const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;