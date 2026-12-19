
const button = document.getElementById("enterButton");

const message = document.getElementById("secretMessage");

button.addEventListener("click", function() {

    message.classList.remove("hidden");

    button.textContent = "Welcome, My Queen";

});
