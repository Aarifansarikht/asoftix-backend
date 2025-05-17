import app from "./app.js";
import config from "./config.js";
import connectDB from "./db/index.js";


const PORT = config.PORT;

connectDB().then(() => {
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
}
).catch((error) => {
  console.error("Error starting server:", error);
  process.exit(1);
});