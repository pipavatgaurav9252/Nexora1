document.querySelector("#myform").addEventListener("submit", (e) => {
    e.preventDefault();

    let getuser = JSON.parse(localStorage.getItem("user"))


    let userdata = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
    };

    if (userdata.username === getuser.name && userdata.password === getuser.password) {

        alert("User Login Successfully...")

    } else {
        alert("user name or password wrong!..")
    }

    e.currentTarget.reset();
    window.location.href = "../index.html";
})