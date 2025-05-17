import jwt from "jsonwebtoken";
import config from "../config.js";
import { handleResponse } from "../utils/handleResponse.js";
import { Admins } from "../models/admin.model.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const { token } = req.headers;
    let user = {};

    if (!token) {
      return handleResponse(res, 401, false, "UNAUTHORIZED");
    }

    const decodedToken = jwt.verify(token, config.JWT_SECRET);
    user = await Admins.findById(decodedToken.id).select("-password");
    
    if (!user) {
      return handleResponse(res, 401, false, "UNAUTHORIZED");
    }
    req.user = user;
    next();
  } catch (error) {
    console.log("authMiddleware error:", error);
    return handleResponse(res, 401, false, "Invalid Access Token", {
      error: error.message,
    });
  }
};
