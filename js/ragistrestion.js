document.querySelector("#registration_form").addEventListener("submit", (e) => {
    e.preventDefault();

    let userData = {
        id: document.getElementById("user-id").value,
        name: document.getElementById("name").value,
        Email: document.getElementById("email").value,
        password: document.getElementById("password").value

    }   
    let user = JSON.stringify(userData);
    localStorage.setItem("user", user);
    e.currentTarget.reset();
    window.location.href = "./login.html";
    alert("user registration successfull.. ");


})