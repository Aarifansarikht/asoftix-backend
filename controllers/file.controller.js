import { Admins } from "../models/admin.model.js";
import { Blogs } from "../models/blog.model.js";
import { Careers } from "../models/career.model.js";
import { Products } from "../models/product.model.js";
import { deleteFromCloudinary } from "../utils/cloudinary.js";
import { handleFileUpload } from "../utils/handleFileUpload.js";
import { handleResponse } from "../utils/handleResponse.js";

// uploadFile function to handle file uploads
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return handleResponse(res, 400, false, "No file uploaded");
    }

    // Determine folder based on file type
    let folderName = "/others";
    const fileType = req.file.mimetype;

    if (fileType.startsWith("image")) {
      folderName = "arolexpharma/images";
    } else if (fileType.startsWith("video")) {
      folderName = "arolexpharma/videos";
    } else if (fileType === "application/pdf") {
      folderName = "arolexpharma/pdfs";
    }

    // Upload the file to Cloudinary
    const fileUrl = await handleFileUpload(req.file, folderName);

    if (!fileUrl)
      return handleResponse(res, 500, false, "Failed to upload file");

    // Return the file URL
    return handleResponse(
      res,
      200,
      true,
      "File uploaded successfully",
      fileUrl
    );
  } catch (error) {
    console.error("Error uploading file:", error);
    return handleResponse(res, 500, false, "Failed to upload file", {
      error: error.message,
    });
  }
};

// deleteCloudinaryFile function to handle file deletions
export const deleteCloudinaryFile = async (req, res) => {
  const { fileUrl } = req.body;

  try {
    if (!fileUrl) {
      return handleResponse(res, 400, false, "No file URL provided");
    }
    const result = await deleteFromCloudinary(fileUrl);
    if (!result) {
      return handleResponse(res, 500, false, "Error while deleting file");
    }
    return handleResponse(res, 200, true, "Successfully deleted file");
  } catch (error) {
    console.error("Error deleting file:", error);
    return handleResponse(res, 500, false, "Error while deleting file", {
      error: error.message,
    });
  }
};

// delete selected file function for deleting file from cloudinary and database
export const deleteSelectedFile = async (req, res) => {
  const { model, fieldPath, id, fileUrl } = req.body;

  try {
    // Define target model
    let targetModel;
    switch (model) {
      case "Admins":
        targetModel = Admins;
        break;
      case "Blogs":
        targetModel = Blogs;
        break;
      case "Careers":
        targetModel = Careers;
        break;
      case "Products":
        targetModel = Products;
        break;
      default:
        return handleResponse(res, 400, false, "Invalid model name");
    }

    // Fetch the document
    const document = await targetModel.findById(id);
    if (!document) return handleResponse(res, 404, false, "Document not found");

    // Convert fieldPath to an array if it's not
    const fields = Array.isArray(fieldPath) ? fieldPath : fieldPath.split(".");

    // Traverse the document to reach the specified field
    let targetField = document;
    for (let i = 0; i < fields.length - 1; i++) {
      targetField = targetField[fields[i]];
      if (!targetField)
        return handleResponse(
          res,
          404,
          false,
          "Field not found in the document"
        );
    }

    const finalField = fields[fields.length - 1]; // Last part of the path

    // Check if the field contains an array of URLs or a single URL
    if (Array.isArray(targetField[finalField])) {
      // Find the index of fileUrl in the array
      const fileIndex = targetField[finalField].indexOf(fileUrl);
      if (fileIndex === -1)
        return handleResponse(
          res,
          404,
          false,
          "File URL not found in the array"
        );

      // Delete the specific file from Cloudinary
      await deleteFromCloudinary(fileUrl);

      // Remove the URL from the array
      targetField[finalField].splice(fileIndex, 1);
    } else if (targetField[finalField] === fileUrl) {
      // Single file field case
      await deleteFromCloudinary(fileUrl);
      targetField[finalField] = null;
    } else {
      return handleResponse(
        res,
        404,
        false,
        "File URL not found in the document"
      );
    }

    // Save the updated document
    await document.save();

    return handleResponse(res, 200, true, "Selected file deleted successfully");
  } catch (error) {
    console.error("Error deleting file:", error);
    return handleResponse(
      res,
      500,
      false,
      "An error occurred while deleting the file",
      { error: error.message }
    );
  }
};
