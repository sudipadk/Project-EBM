import mongoose, { Schema } from "mongoose";

const addressSchema = new Schema({
  street: {
    type: String,
    trim: true,
  },
  city: {
    type: String,
    trim: true,
  },
  district: {
    type: String,
    trim: true,
  },
  lat: {
    type: String,
  },
  lng: {
    type: String,
  },
}, { _id: false });

const companySchema = new Schema({
  email: {
    type: String,
    trim: true,
    unique: true,
    required: true,
    lowercase: true,
  },
  companyName: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
  address: {
    type: addressSchema,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [8, "Must be at least 8 characters"],
  },

  // Profile completion fields (optional initially)
  companyType: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    
  },
  companyLogo: {
    type: String,
  },
  panNumImg: {
    type: String,
  },
  estdDate: {
    type: Date,
  },
  phone: {
    type: String,
    trim: true,
  },
  ownerId: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  profileImg: {
    type: String,
  },

  socials: {
    instagram: {
       type: String, trim: true 
      },
    facebook: {
       type: String, trim: true 
      },
    x: { 
      type: String, trim: true 
      },
  },

  // Verification status
  isVerified: {
    type: Boolean,
    default: false,
  },
  verificationStep: {
    type: Number,
    default: 1, // 1 = basic info, 2 = profile completed
  },
  
  // Auth tokens
  refreshToken: {
    type: String,
  },
  refreshTokenExp: {
    type: Date,
  },
  resetCode: {
    type: String,
  },
  resetCodeExp: {
    type: Date,
  }
}, { timestamps: true });

// Add methods
companySchema.methods.isProfileComplete = function() {
  return this.verificationStep === 2 && this.isVerified;
};

const Company = mongoose.model("Company", companySchema);

export default Company;