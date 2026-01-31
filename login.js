function loginUser()
{

    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;

    if(email==""||password==""){
        alert("Please fill out all the fields!!");
        return false;
    }

    fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            localStorage.setItem("loggedInUser",data.username);
            alert("Login successful!");
            window.location.href = "/dashboard.html";
        } else {
            alert("Invalid email or password");
        }
    })
    .catch(err => {
        console.error(err);
        alert("Server error");
    });

    return false;
}