import { v2 as cloudinary } from "cloudinary";
import { deleteLocalFile } from "./deleteLocalFile.js";
import config from "../config.js";

// Configuration
cloudinary.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret,
});

const uploadOnCloudinary = async (localFilePath, folderName) => {
  try {
    if (!localFilePath) return null;

    const fileExtension = localFilePath.split(".").pop().toLowerCase();
    const isImage = [
      "jpg",
      "jpeg",
      "png",
      "gif",
      "bmp",
      "svg",
      "webp",
    ].includes(fileExtension);
    const isVideo = ["mp4", "mkv", "avi", "mov", "wmv", "flv"].includes(
      fileExtension
    );

    const resourceType = isImage ? "image" : isVideo ? "video" : "raw";

    const result = await cloudinary.uploader.upload(localFilePath, {
      folder: folderName,
      resource_type: resourceType,
      type: "upload",
    });

    deleteLocalFile(localFilePath);

    return result;
  } catch (error) {
    deleteLocalFile(localFilePath);
    console.error("Error uploading to Cloudinary:", error);
    return null;
  }
};

const deleteFromCloudinary = async (fileUrl) => {
  try {
    // Extract the public ID from the file URL
    const urlParts = fileUrl.split("/");
    const publicIdWithExtension = urlParts
      .slice(urlParts.indexOf("upload") + 2)
      .join("/");

    // Determine the resource type based on the URL
    let resourceType = "image";
    if (fileUrl.includes("/pdfs/")) {
      resourceType = "raw";
    }

    const publicId =
      resourceType === "raw"
        ? publicIdWithExtension
        : publicIdWithExtension.replace(/\.[^/.]+$/, "");

    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });

    if (result.result === "ok") {
      return true;
    } else {
      console.log(`Failed to delete file from Cloudinary: ${fileUrl}`);
      return false;
    }
  } catch (error) {
    console.error(`Error deleting file from Cloudinary: ${error.message}`);
    return false;
  }
};
export { uploadOnCloudinary, deleteFromCloudinary };
