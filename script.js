const form = document.getElementById("myForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value;

    if(name.length < 3){
        alert("Name must contain at least 3 characters.");
        return;
    }

    if(password.length < 8){
        alert("Password must contain at least 8 characters.");
        return;
    }

    alert("Form Submitted Successfully!");

    form.reset();

});