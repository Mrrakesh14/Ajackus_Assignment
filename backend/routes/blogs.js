const express = require("express");
const router = express.Router();
const db = require("../db");

// Create Blog
router.post("/", (req, res) => {
  const { title, content, author } = req.body;

  db.run(
    "INSERT INTO blogs (title, content, author) VALUES (?, ?, ?)",
    [title, content, author],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Blog post created successfully",
        postId: this.lastID,
      });
    },
  );
});

// Get All Blogs
router.get("/", (req, res) => {
  db.all("SELECT * FROM blogs", [], (err, rows) => {
    res.json(rows);
  });
});

// Get Single Blog
router.get("/:id", (req, res) => {
  db.get("SELECT * FROM blogs WHERE id=?", [req.params.id], (err, row) => {
    res.json(row);
  });
});

// Update Blog
router.put("/:id", (req, res) => {
  const { title, content, author } = req.body;

  db.run(
    `UPDATE blogs SET title=?, content=?, author=?, updated_at=CURRENT_TIMESTAMP WHERE id=?`,
    [title, content, author, req.params.id],
    () => res.json({ message: "Updated successfully" }),
  );
});

// Delete Blog
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM blogs WHERE id=?", [req.params.id], () =>
    res.json({ message: "Deleted successfully" }),
  );
});

module.exports = router;
