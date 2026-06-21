let DarkMode = false;

const themeStatus = document.getElementById("themeStatus");
const themeBtn = document.getElementById("themeBtn");

function applyTheme() {

    themeStatus.textContent = DarkMode
        ? " Dark Mode"
        : " Light Mode";

    themeBtn.textContent = DarkMode
        ? " Switch to Light Mode"
        : " Switch to Dark Mode";

    if (DarkMode) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
}

themeBtn.addEventListener("click", function () {
    DarkMode = !DarkMode;
    applyTheme();
});

applyTheme();