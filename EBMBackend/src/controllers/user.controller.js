import mongoose from "mongoose";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrorHandler.js";
import User from "../models/user.models.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { generateAccessAndRefreshToken } from "../middlewares/auth.middleware.js";

const registerUser = asyncHandler(async (req, res) => {
    const { username, name, email, password } = req.body;

    if ([username, name, email, password].some((field) => field?.trim() === "")) {
        throw new ApiError(400, "All fields are required.");
    }

    const existingUser = await User.findOne({
        $or: [{ username }, { email }],
    });

    if (existingUser) {
        throw new ApiError(409, "User with email or username already exists.");
    }

    const newUser = await User.create({ email, name, password, username });

    const createdUser = await User.findById(newUser._id).select("-password -refreshToken");

    if (!createdUser) {
        throw new ApiError(500, "Something went wrong while creating user.");
    }

    return res.status(201).json(new ApiResponse(200, "Created user successfully"));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(401, "User invalid credentials");
  }

  const isPasswordCorrect = await user.correctPassword(password, user.password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Password invalid credentials");
  }

  // Generate tokens
  const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id, "user");

  // Send tokens in JSON (or you can send as HttpOnly cookies)
  return res.status(200).json(
    new ApiResponse(200, {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        role: "user",
      },
      token: accessToken,
      refreshToken,
    }, "Login successful")
  );
});



const logoutUser = asyncHandler(async(req,res)=>{
    await User.findByIdAndUpdate(
     req.user._id,
     {
       $set:{
         refreshToken:undefined
       }
     },
     {
       new:true
     }
     )
     const options={
         httpOnly:true,
         secure:true
     }
     return res
     .status(200)
     .cookie("accessToken",accessToken,options)
     .cookie("refreshToken",refreshToken,options)
     .json(
       new ApiResponse(
         200,{},"User logged out successfully."
       )
     )
});

const refreshAccessToken= asyncHandler(async(req,res)=>{
    const newRefreshToken=req.cookies.refreshToken || req.body.refreshToken
  
    if(!newRefreshToken){
      throw new ApiError(401,"Unauthorized request")
    }
  
      try {
        const decodedToken = jwt.verify(newRefreshToken,process.env.REFRESH_TOKEN_SECRET)
        
        const user=await(User.findById(decodedToken?._id))
    
        if(!user){
          throw new ApiError(401,"Invalid Refresh Token")
        }
    
        if(newRefreshToken !==user?.refreshToken){
          throw new ApiError(401,"Refresh token is expired or used.")
        }
    
        const options={
          httpOnly:true,
          secure:true,
    
        }
    
        const{accessToken,refreshToken}=await(genereateAccessAndRefreshToken(user._id))
        return res
        .status(200)
        .cookie("accessToken",accessToken,options)
        .cookie("refreshToken",refreshToken,options)
    
        .json(
          new ApiResponse(
            200,{accessToken,refreshToken:refreshToken},
            "Access Token Refreshed"
          )
        )
      } catch (error) {
        throw new ApiError(402,error?.message || "Invalid refresh token ")
      }
  
  });

  const changeCurrentPassword= asyncHandler(async(req,res)=>{
    const{oldPassword,newPassword}=req.body
  
    const user= await User.findById(req.user?._id)
    const isPasswordCorrect =await user.isPasswordCorrect(oldPassword)
  
    if(!isPasswordCorrect){
      throw new ApiError(400,"Invalid old password.")
    }
    user.password=newPassword
    await user.save({
      validateBeforeSave:false,
    })
  
    return res
    .status(200)
    .json(new ApiResponse(200,{},"Your password is changed."))
  
  });

  const getCurrentUser= asyncHandler(async(req,res)=>{
    return res
    .status(200)
    .json(new ApiResponse(
      200, req.user,"current user fetched successfully."
    ))
  });



export { registerUser, 
        loginUser,
        logoutUser,
        refreshAccessToken,
        changeCurrentPassword,
        getCurrentUser};
