import mongoose,{Schema} from "mongoose";
import bcrypt from "bcrypt";


const userSchema = new Schema({
  username: {
    type: String,
    lowercase: true,
    required: true,
    unique: true,
    trim: true,
    min: [4, "Username must be at least 4 characters"],
    max: [20, "Username must be at most 20 characters"],
    index: true,
  },
  email: {
    type: String,
    trim: true,
    unique: true,
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
  phone: {
    type: String,
    trim: true,
    default: "",
    sparse: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    max: [16, "At most 16 characters"],
    min: [8, "Must be at least 8 characters"],
    select:false,
  },
  address: {
    type: String,
    trim: true,
    index: true,
    default:"",
  },
  profileImg: {
    type: String,
    default:""
  },
  refreshToken: {
    type: String,
  },
  isActive:
  { 
    type: Boolean,
     default: true 
  },
  isDeleted: 
  {
     type: Boolean,
      default: false
  },

}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.isPasswordCorrect = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};


const User = mongoose.model("User", userSchema);

export default User;