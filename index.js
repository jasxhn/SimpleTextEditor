const Note = document.getElementById("note");
const Savebtn = document.getElementById("savebtn");
const Clearbtn = document.getElementById("clearbtn");
const Darkmode = document.getElementById("darkmode");
const Body = document.body;

Note.value = localStorage.getItem("myNote") || "";

Savebtn.addEventListener("click", () => {
  localStorage.setItem("myNote", Note.value);
});

Clearbtn.addEventListener("click", () => {
  Note.value = "";
  localStorage.removeItem("myNote");
});

Darkmode.addEventListener("click", () => {
  Body.classList.toggle("dark");
});
