
const SECRET_PASSWORD = "36342007.";

const unlockForm = document.getElementById("unlockForm");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error");

unlockForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (passwordInput.value === SECRET_PASSWORD) {

        errorMessage.style.color = "#b9d6ff";
        errorMessage.textContent = "Access granted... ❤️";

        setTimeout(() => {
            window.location.href = "surprise.html";
        }, 1000);

    } else {
        errorMessage.textContent =
            "Not quite, my love. Try again. ✨";

        passwordInput.value = "";
        passwordInput.focus();
    }
});
