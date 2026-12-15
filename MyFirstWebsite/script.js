const helloButton = document.getElementById("helloButton");
const message = document.getElementById("message");

helloButton.addEventListener("click", () => {
  message.textContent = "Nice! Your JavaScript is working. 🎉";
  helloButton.textContent = "Clicked!";
});
