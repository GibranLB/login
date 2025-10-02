const loginForm = document.getElementById("login-form");
const success = document.getElementById("success-message");

loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username=="Carlos" && password == "carlos123"){
        success.style.display = "block;"
        success.textContent = "Login fan de peso deidad";
    }else{
        alert("Usuario password incorrecto, hazte fan de peso deidad");
    }
})