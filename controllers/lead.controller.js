import { Leads } from "../models/lead.model.js";
import { handleResponse } from "../utils/handleResponse.js";

/* ---------------- ADD LEAD ---------------- */
export const addLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
      return handleResponse(res, 400, false, "All fields are required");
    }

    const lead = await Leads.create({
      name,
      email,
      phone,
      message,
    });

    return handleResponse(res, 201, true, "Lead added successfully", lead);
  } catch (error) {
    return handleResponse(res, 500, false, "Error adding lead", {
      error: error.message,
    });
  }
};

/* ---------------- GET ALL LEADS ---------------- */
export const getAllLeads = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { search = "", status } = req.query;

    // 🔎 Build filter object
    const filter = {};

    // Search by client name
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    // Filter by status
    if (status) {
      filter.status = status;
    }

    const leads = await Leads.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalLeads = await Leads.countDocuments(filter);

    return handleResponse(res, 200, true, "Leads fetched successfully", {
      leads,
      totalLeads,
      totalPages: Math.ceil(totalLeads / limit),
      currentPage: page,
    });
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching leads", {
      error: error.message,
    });
  }
};


/* ---------------- GET LEAD BY ID ---------------- */
export const getLeadById = async (req, res) => {
  try {
    const lead = await Leads.findById(req.params.id);

    if (!lead) {
      return handleResponse(res, 404, false, "Lead not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Lead fetched successfully",
      lead
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching lead", {
      error: error.message,
    });
  }
};

/* ---------------- UPDATE LEAD STATUS ---------------- */
export const updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["new", "contacted", "closed"].includes(status)) {
      return handleResponse(res, 400, false, "Invalid status value");
    }

    const lead = await Leads.findById(req.params.id);

    if (!lead) {
      return handleResponse(res, 404, false, "Lead not found");
    }

    lead.status = status;
    await lead.save();

    return handleResponse(
      res,
      200,
      true,
      "Lead status updated successfully",
      lead
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error updating lead status", {
      error: error.message,
    });
  }
};

/* ---------------- DELETE LEAD ---------------- */
export const deleteLead = async (req, res) => {
  try {
    const lead = await Leads.findByIdAndDelete(req.params.id);

    if (!lead) {
      return handleResponse(res, 404, false, "Lead not found");
    }

    return handleResponse(res, 200, true, "Lead deleted successfully");
  } catch (error) {
    return handleResponse(res, 500, false, "Error deleting lead", {
      error: error.message,
    });
  }
};
