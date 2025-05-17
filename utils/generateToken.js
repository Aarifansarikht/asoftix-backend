import jwt from "jsonwebtoken";
import config from "../config.js";

export const generateToken = function (id, userName, name) {
  return jwt.sign(
    { id, userName, name },
    config.JWT_SECRET,
  );
};
