import express from "express";
import cors from "cors";
import config from "./config.js";
const app = express();

app.use(
  cors({
    origin: config.CORS_ORIGIN,
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Import routes
import fileRoute from "./routes/file.routes.js";
import adminRoute from "./routes/admin.routes.js";
import contactUs from "./routes/contactUs.routes.js";
import blogRoute from "./routes/blog.routes.js";
import categoryRoute from "./routes/category.routes.js";
import productRoute from "./routes/product.routes.js";
import careerRoute from "./routes/career.routes.js";
import projectRoute from "./routes/project.route.js";
import leadRoute from "./routes/lead.route.js";
import statsRoutes from "./routes/stats.route.js";
//routes declaration
app.use("/api/file", fileRoute);
app.use("/api/admin", adminRoute);
app.use("/api/contactUs", contactUs);
app.use("/api/blog", blogRoute);
app.use("/api/category", categoryRoute);
app.use("/api/product", productRoute);
app.use("/api/career", careerRoute);
app.use("/api/project", projectRoute);
app.use("/api/lead", leadRoute);
app.use("/api/stats", statsRoutes);
export default app;
