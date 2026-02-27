const express = require("express");
const cors = require("cors");

const blogRoutes = require("./routes/blogs");
const aiRoutes = require("./routes/ai");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/blogs", blogRoutes);
app.use("/api/ai-suggestions", aiRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
