const themeBtn = document.getElementById("theme-btn");

// عند فتح الموقع
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☀️";
}

if (themeBtn) {

    themeBtn.onclick = () => {

        document.body.classList.toggle("light");

        if (document.body.classList.contains("light")) {
            localStorage.setItem("theme", "light");
            themeBtn.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "dark");
            themeBtn.textContent = "🌙";
        }

    };

}