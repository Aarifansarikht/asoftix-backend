import { Leads } from "../models/lead.model.js";
import { Projects } from "../models/project.model.js";
import { Blogs } from "../models/blog.model.js";
import { handleResponse } from "../utils/handleResponse.js";

export const getStats = async (req, res) => {
  try {
    const [
      totalLeads,
      activeProjects,
      webProjects,
      mobileProjects,
      totalBlogs,
    ] = await Promise.all([
      Leads.countDocuments(),
      Leads.countDocuments({ status: "contacted" }),
      Projects.countDocuments({ projectType: "web" }),
      Projects.countDocuments({ projectType: "mobile" }),
      Blogs.countDocuments(),
    ]);

    const stats = [
      {
        key: "leads",
        title: "Total Leads",
        value: totalLeads,
        change: "+",
      },
      {
        key: "active",
        title: "Active Projects",
        value: activeProjects,
        change: "+",
      },
      {
        key: "web",
        title: "Web Projects",
        value: webProjects,
        change: "+",
      },
      {
        key: "mobile",
        title: "Mobile Projects",
        value: mobileProjects,
        change: "+",
      },
      {
        key: "blogs",
        title: "Blogs",
        value: totalBlogs,
        change: "+",
      },
    ];

    return handleResponse(res, 200, true, "Stats fetched successfully", stats);
  } catch (error) {
    return handleResponse(res, 500, false, "Error fetching stats", {
      error: error.message,
    });
  }
};
