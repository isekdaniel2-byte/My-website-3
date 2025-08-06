let posts = JSON.parse(localStorage.getItem("posts")) || {};
let currentUser = null;

function login() {
  const username = document.getElementById("usernameInput").value.trim();
  if (username === "") {
    alert("Please enter a username.");
    return;
  }

  currentUser = username;

  // Create space for this user if they’re new
  if (!posts[currentUser]) {
    posts[currentUser] = [];
  }

  document.getElementById("loginSection").style.display = "none";
  document.querySelector("main").style.display = "block";

  loadPosts();
}

function loadPosts() {
  const ideaFeed = document.getElementById("ideaFeed");
  ideaFeed.innerHTML = "";

  const userPosts = posts[currentUser] || [];

  userPosts.forEach((post, index) => {
    const idea = document.createElement("div");
    idea.className = "idea";

    idea.innerHTML = `
      <p contenteditable="false" id="postText-${index}">${post.text}</p>
      ${post.image ? `<img src="${post.image}" style="max-width:100%">` : ""}
      <small>Posted on ${post.time}</small><br>
      <button onclick="editPost(${index})">✏️ Edit</button>
      <button onclick="deletePost(${index})">🗑 Delete</button>
      <button onclick="likePost(${index})">👍 Like (${post.likes || 0})</button>
    `;

    ideaFeed.prepend(idea);
  });
}
function postIdea() {
  const input = document.getElementById("ideaInput");
  const text = input.value.trim();

  if (text === "") {
    alert("Please type something.");
    return;
  }

  const newPost = {
    text,
    time: new Date().toLocaleString(),
    image: null,
    likes: 0
  };

  if (!posts[currentUser]) posts[currentUser] = [];
  posts[currentUser].push(newPost);

  localStorage.setItem("posts", JSON.stringify(posts));
  input.value = "";
  loadPosts();
}


function savePost(post) {
  if (!posts[currentUser]) posts[currentUser] = [];
  posts[currentUser].push(post);
  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}
function likePost(index) {
  posts[currentUser][index].likes++;
  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}
function clearAll() {
  if (confirm("Clear all your posts?")) {
    posts[currentUser] = [];
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
  }
}
function postIdea() {
  const input = document.getElementById("ideaInput");
  const imageInput = document.getElementById("imageInput");
  const text = input.value.trim();
  const file = imageInput.files[0];

  if (text === "" && !file) {
    alert("Please type something or choose an image.");
    return;
  }

  const newPost = {
    text,
    time: new Date().toLocaleString(),
    image: null,
    likes: 0
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      newPost.image = e.target.result;
      savePost(newPost); // Save after loading image
    };
    reader.readAsDataURL(file);
  } else {
    savePost(newPost);
  }

  // Clear input fields
  input.value = "";
  imageInput.value = "";
}

function savePost(post) {
  if (!posts[currentUser]) posts[currentUser] = [];
  posts[currentUser].push(post);
  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}
