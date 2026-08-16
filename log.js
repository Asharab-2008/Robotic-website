const loginbht = document.getElementById("loginbht");
const closeModal = document.getElementById("closeModal");
const loginModal = document.getElementById("loginModal");

loginbht.addEventListener("click", () => {
  loginModal.classList.add("active");
});

closeModal.addEventListener("click", () => {
  loginModal.classList.remove("active");
});

loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) {
    loginModal.classList.remove("active");
  }
});

const loginForm = document.getElementById("loginForm");
const successMsg = document.getElementById("successMsg");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stops page from refreshing

  const email = document.getElementById("userEmail").value;

  loginModal.classList.remove("active"); // close popup
  loginbht.style.display = "none";       // hide login button
  successMsg.style.display = "block";    // show message
  successMsg.textContent = email + " has successfully logged in!";
});