document.addEventListener("DOMContentLoaded", function () {

    const user = localStorage.getItem("loggedInUser");

    if (!user) {
        window.location.href = "register.html";
        return;
    }

    document.getElementById("userName").innerText = user;
});

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "register.html";
}
