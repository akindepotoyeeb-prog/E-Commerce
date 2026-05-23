const bar = document.getElementById("bar");
const nav = document.getElementById("navbar");
const closeBar = document.getElementById("close");

bar.addEventListener("click", () => {
  nav.classList.add("active");
  console.log("clicked");
});

closeBar.addEventListener("click", () => {
  nav.classList.remove("active");
});
