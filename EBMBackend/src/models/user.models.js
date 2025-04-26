import mongoose,{Schema} from "mongoose";
import bcrypt from "bcryptjs";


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
  fullName: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    max: [16, "At most 16 characters"],
    min: [8, "Must be at least 8 characters"],
  },
  address: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
  profileImg: {
    type: String,
    required: true,
  },
  refreshToken: {
    type: String,
  },
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});


userSchema.methods.correctPassword = async function (candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.createAccessToken = function () {
  // Implement token logic here
};

userSchema.methods.createRefreshToken = function () {
  // Implement refresh token logic here
};

userSchema.methods.createPasswordResetToken = function () {
  // Implement password reset token logic here
};

userSchema.methods.changedPasswordAfter = function (JWTTimestamp) {
  // Implement password change check logic here
};

const User = mongoose.model("User", userSchema);
module.exports = User;
