import { Admins } from "../models/admin.model.js";
import { generateToken } from "../utils/generateToken.js";
import { handleResponse } from "../utils/handleResponse.js";

//admin login
export const adminLogin = async (req, res) => {
  try {
    const { userName, password } = req.body;

    //check if userName and password are provided
    if (!userName || !password) {
      return handleResponse(res, 400, false, "userName and Password required");
    }

    //check admin exists
    const adminExists = await Admins.findOne({ userName });

    if (!adminExists) {
      return handleResponse(res, 404, false, "Admin not found");
    }

    //check passowor is correct or not
    const isPasswordValid = await adminExists.isPasswordCorrect(password);
    if (!isPasswordValid) {
      return handleResponse(res, 401, false, "Invalid userName or Password.");
    }

    //generate token
    const token = generateToken(
      adminExists._id,
      adminExists.userName,
      adminExists.name
    );
    let adminData = adminExists.toObject();
    delete adminData.password;
    adminData.token = token;
    //set token in response header
    res.set({ token });

    return handleResponse(
      res,
      200,
      true,
      "Admin logged in successfully",
      adminData
    );
  } catch (error) {
    console.log("Error while admin login: ", error);
    return handleResponse(res, 500, false, "Error While Admin Login: ", {
      error: error.message,
    });
  }
};
//admin logout
export const adminLogout = async (req, res) => {
  try {
    const userId = req.user._id;

    //find admin
    const adminExists = await Admins.findById(userId);
    if (!adminExists) {
      return handleResponse(res, 404, false, "Admin not found");
    }
    //set token
    res.set({ token: null });

    return handleResponse(res, 200, true, "Admin logged out successfully");
  } catch (error) {
    console.log("Error while Admin logout:", error);
    return handleResponse(res, 500, false, "Error while Admin logging out", {
      error: error.message,
    });
  }
};
//update admin password
export const updateAdminPassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const { oldPassword, newPassword } = req.body;

    //check oldPassword and newPassword are provided
    if (!oldPassword || !newPassword) {
      return handleResponse(
        res,
        400,
        false,
        "oldPassword and newPassword required"
      );
    }

    const adminExists = await Admins.findById(userId);
    if (!adminExists) {
      return handleResponse(res, 404, false, "Admin not found");
    }

    //check if oldPassword is correct or not
    const isOldPasswordCorrect = await adminExists.isPasswordCorrect(
      oldPassword
    );
    if (!isOldPasswordCorrect) {
      return handleResponse(res, 400, false, "Old Password is Incorrect.");
    }

    //update to new password
    adminExists.password = newPassword;
    await adminExists.save();

    return handleResponse(res, 200, true, "Password Updated Successfully.");
  } catch (error) {
    console.log("Error while admin password update :", error);
    return handleResponse(res, 500, false, "Error while updating password", {
      error: error.message,
    });
  }
};
//create admin
export const registerAdmin = async (req, res) => {
  try {
    const { name, userName, password } = req.body;
    const admin = new Admins({ name, userName, password });
    const newAdmin = await admin.save();

    return handleResponse(res, 201, true, "Admin created :", { newAdmin });
  } catch (error) {
    console.log("Error while registering Admin:", error);
    return handleResponse(res, 500, false, "Error while registering Admin", {
      error: error.message,
    });
  }
};
