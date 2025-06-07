// utils/uploadFile.js
import fs from "fs";
import cloudinary from "./Cloudinary.js";

export const uploadToCloudinary = async (localFilePath, folder = "events") => {
  try {
    if (!localFilePath) return null;

    const result = await cloudinary.uploader.upload(localFilePath, {
      folder,
    });

    // remove local file
    fs.unlinkSync(localFilePath);

    return result.secure_url;
  } catch (error) {
    fs.unlinkSync(localFilePath); // Remove the file on error
    throw error;
  }
};
