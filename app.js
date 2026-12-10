const button = document.querySelector("#switcher");
const page = document.querySelector("body");

function darkMode() {
  page.classList.toggle('darkmode')
}

button.addEventListener("click", darkMode)
