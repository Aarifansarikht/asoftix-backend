import { Projects } from "../models/project.model.js";
import { handleResponse } from "../utils/handleResponse.js";

/* ---------------- CREATE PROJECT ---------------- */
export const createProject = async (req, res) => {
  try {
    const {
        projectType,
      title,
      clientName,
      category,
      liveLink,
      description,
      techStack,
      coverImage,
      screenshots,
         position,
    } = req.body;

    if (
        !projectType||
      !title ||
      !clientName ||
      !category ||
      !description ||
      !techStack?.length ||
      !coverImage
    ) {
      return handleResponse(res, 400, false, "Required fields missing");
    }

    const project = await Projects.create({
      projectType,
      title,
      clientName,
      category,
      liveLink,
      description,
      techStack,
      coverImage,
      screenshots: screenshots || [],
       position: position ?? 0,
    });

    return handleResponse(
      res,
      201,
      true,
      "Project created successfully",
      project
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error creating project", {
      error: error.message,
    });
  }
};

/* ---------------- GET ALL PROJECTS ---------------- */
export const getAllProjects = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    /* ---------------- FILTER ---------------- */
    const filter = {};

    // 🔍 Search by project title
    if (search) {
      filter.title = {
        $regex: search,
        $options: "i", // case-insensitive
      };
    }

    /* ---------------- QUERY ---------------- */
     const projects = await Projects.find(filter)
      .populate("category")
      .sort({
        position: 1,      // ✅ POSITION FIRST
        createdAt: -1,    // fallback
      })
      .skip(skip)
      .limit(limit);

    const totalProjects = await Projects.countDocuments(filter);
    const totalPages = Math.ceil(totalProjects / limit);

    return handleResponse(res, 200, true, "Projects retrieved successfully", {
      projects,
      totalProjects,
      currentPage: page,
      totalPages,
    });
  } catch (error) {
    console.error("Error retrieving projects:", error);
    return handleResponse(res, 500, false, "Error retrieving projects", {
      error: error.message,
    });
  }
};


/* ---------------- GET PROJECT BY ID ---------------- */
export const getProjectById = async (req, res) => {
  try {
    const project = await Projects.findById(req.params.id);

    if (!project) {
      return handleResponse(res, 404, false, "Project not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Project fetched successfully",
      project
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching project", {
      error: error.message,
    });
  }
};

/* ---------------- UPDATE PROJECT ---------------- */
export const updateProject = async (req, res) => {
  try {
    const project = await Projects.findById(req.params.id);

    if (!project) {
      return handleResponse(res, 404, false, "Project not found");
    }

    const fields = [
      "title",
      "clientName",
      "category",
      "liveLink",
      "description",
      "techStack",
      "coverImage",
      "screenshots",
      "position", // ✅ NEW
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        project[field] = req.body[field];
      }
    });

    await project.save();

    return handleResponse(res, 200, true, "Project updated successfully", project);
  } catch (error) {
    return handleResponse(res, 500, false, "Error updating project", {
      error: error.message,
    });
  }
};

/* ---------------- DELETE PROJECT ---------------- */
export const deleteProject = async (req, res) => {
  try {
    const project = await Projects.findByIdAndDelete(req.params.id);

    if (!project) {
      return handleResponse(res, 404, false, "Project not found");
    }

    return handleResponse(
      res,
      200,
      true,
      "Project deleted successfully"
    );
  } catch (error) {
    return handleResponse(res, 500, false, "Error deleting project", {
      error: error.message,
    });
  }
};
