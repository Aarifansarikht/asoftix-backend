import { Careers } from "../models/career.model.js";
import { handleResponse } from "../utils/handleResponse.js";

//submit career
export const submitCareer = async (req, res) => {
  try {
    const { name, age, address, experience, qualification, resume, phone, email } = req.body;

    if (!name || !age || !address || !experience || !qualification || !resume || !phone || !email) {
      return handleResponse(res, 400, false, "All fields are required");
    }

    const newCareer = new Careers({
      name,
      age,
      address,
      experience,
      qualification,
      resume,
      phone,
      email
    });
    await newCareer.save();

    return handleResponse(
      res,
      201,
      true,
      "Career submitted successfully",
      newCareer
    );
  } catch (error) {
    console.error("Error submitting career:", error);
    return handleResponse(res, 500, false, "Error submitting career", {
      error: error.message,
    });
  }
};
// get all careers with pagination
export const getAllCareers = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const careers = await Careers.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    const totalCareers = await Careers.countDocuments();
    const totalPages = Math.ceil(totalCareers / limit);
    return handleResponse(res, 200, true, "Careers retrieved successfully", {
      careers,
      totalCareers,
      totalPages,
      currentPage: page,
      limit,
    });
  } catch (error) {
    console.error("Error retrieving careers:", error);
    return handleResponse(res, 500, false, "Error retrieving careers", {
      error: error.message,
    });
  }
};
