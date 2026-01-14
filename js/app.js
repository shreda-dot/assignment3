const API_URL =  "https://maryetta-nonevadible-valentine.ngrok-free.dev"    //  /wp-json/wp/v2/posts;
fetch(API_URL)
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById("posts");

    posts.forEach(post => {
      container.innerHTML += `
        <div class="post">
          <h2>${post.title.rendered}</h2>
          <div>${post.content.rendered}</div>
          <a href="edit.html?id=${post.id}">Edit</a>
        </div>
      `;
    });
  });

Authorization: "Basic " + btoa("OuB3 T4iO gFSi be6B fAor 1iXw")

function createPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Basic " + btoa("username:APPLICATION_PASSWORD")
    },
    body: JSON.stringify({
      title,
      content,
      status: "publish"
    })
  })
  .then(res => res.json())
  .then(() => alert("Post created!"));
}
const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

if (postId) {
  fetch(`${API_URL}/${postId}`)
    .then(res => res.json())
    .then(post => {
      document.getElementById("title").value = post.title.rendered;
      document.getElementById("content").value = post.content.rendered;
    });
}

function updatePost() {
  fetch(`${API_URL}/${postId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Basic " + btoa("username:APPLICATION_PASSWORD")
    },
    body: JSON.stringify({
      title: title.value,
      content: content.value
    })
  })
  .then(() => alert("Post updated!"));
}
function deletePost(id) {
  if (!confirm("Delete this post?")) return;

  fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": "Basic " + btoa("username:APPLICATION_PASSWORD")
    }
  }).then(() => location.reload());
}

