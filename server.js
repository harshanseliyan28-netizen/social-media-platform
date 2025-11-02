const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let posts = [];
let idCounter = 1;

app.get("/api/posts", (req, res) => {
  res.json(posts);
});

app.post("/api/posts", (req, res) => {
  const { content, image } = req.body;
  const newPost = { id: idCounter++, content, image, likes: 0, comments: [] };
  posts.unshift(newPost);
  res.json(newPost);
});

app.post("/api/posts/:id/like", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (post) post.likes++;
  res.json(post);
});

app.post("/api/posts/:id/comment", (req, res) => {
  const post = posts.find((p) => p.id === parseInt(req.params.id));
  if (post) {
    post.comments.push(req.body.comment);
    res.json(post);
  } else {
    res.status(404).json({ message: "Post not found" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
