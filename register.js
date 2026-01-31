function registerUser()
{
    let username = document.getElementById("Username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(username==""||email==""||password==""){
        alert("Please fill all the fields!!");
        return false;
    }

    if(password.length < 8){
        alert("Password must be of 8 character!!");
        return false;
    }

    fetch("/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            email,
            password
        })
    })
    .then(response => response.json())
    .then(data => {
        localStorage.setItem("loggedInUser",data.username);
        alert(data.message);
        window.location.href = "/dashboard.html";
    })
    .catch(error => {
        console.error(error);
        alert("Server error");
    });


    return false;
}