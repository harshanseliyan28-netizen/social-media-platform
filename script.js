const feed = document.getElementById("feed");
const postBtn = document.getElementById("postBtn");

async function loadFeed() {
  const res = await fetch("http://localhost:5000/api/posts");
  const posts = await res.json();
  feed.innerHTML = posts
    .map(
      (p) => `
      <div class="post">
        <p>${p.content}</p>
        ${p.image ? `<img src="${p.image}" alt="Post Image" />` : ""}
        <div class="actions">
          <button onclick="likePost(${p.id})">👍 ${p.likes}</button>
          <button onclick="commentPost(${p.id})">💬 ${p.comments.length}</button>
        </div>
      </div>`
    )
    .join("");
}

postBtn.addEventListener("click", async () => {
  const content = document.getElementById("postContent").value;
  const image = document.getElementById("imageURL").value;
  if (!content) return alert("Please write something!");
  await fetch("http://localhost:5000/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, image }),
  });
  document.getElementById("postContent").value = "";
  document.getElementById("imageURL").value = "";
  loadFeed();
});

async function likePost(id) {
  await fetch(`http://localhost:5000/api/posts/${id}/like`, { method: "POST" });
  loadFeed();
}

async function commentPost(id) {
  const comment = prompt("Enter your comment:");
  if (!comment) return;
  await fetch(`http://localhost:5000/api/posts/${id}/comment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment }),
  });
  loadFeed();
}

loadFeed();
