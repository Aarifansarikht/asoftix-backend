import { uploadOnCloudinary } from "./cloudinary.js";

export const handleFileUpload = async (file, folder) => {
  if (file) {
    const result = await uploadOnCloudinary(file.path, folder);
    if (result) {
      return result.secure_url;
    } else {
      return null;
    }
  }
  return null;
};
