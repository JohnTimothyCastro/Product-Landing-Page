// Castro, John Timothy P.
// 24-4863-130

const menuBtn = document.getElementById("menu-btn");
const nav = document.querySelector(".nav-links");

menuBtn.onclick = () => {
  nav.classList.toggle("show");
};

document.getElementById("cta-btn").onclick = () => {
  document.body.style.background = "#9333ea";
  alert("Welcome to the Future 🚀");
};

document.getElementById("subscribeBtn").onclick = () => {
  const email = document.querySelector("input").value;
  if(email === "") {
    alert("Please enter email!");
  } else {
    alert("Subscribed successfully 🎉");
  }
};

document.querySelectorAll("a").forEach(link => {
  link.onclick = function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  };
});