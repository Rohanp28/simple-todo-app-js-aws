const API_URL = "http://localhost:5000/api/users";

// const API_URL =
//   window.location.hostname === "localhost"
//     ? "http://localhost:5000/api/users"
//     : "https://YOUR_BACKEND_DOMAIN_OR_EC2_IP/api/users";

const form = document.getElementById("userForm");
const userList = document.getElementById("userList");

// Fetch users
async function getUsers() {
  const res = await fetch(API_URL);
  console.log(res);
  const users = await res.json();
  console.log(users);

  userList.innerHTML = "";
  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = `${user.name} - ${user.email}`;
    userList.appendChild(li);
  });
}

// Add user
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });

  form.reset();
  getUsers();
});

// Load users on page load
getUsers();
