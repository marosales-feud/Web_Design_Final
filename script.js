
// Dynamic Date and Time
function updateDateTime(){
let now = new Date();
document.getElementById("datetime").innerHTML = now;
}

setInterval(updateDateTime,1000);


// Greeting Button
function showGreeting(){
document.getElementById("greeting").innerHTML =
"Hello! Welcome to our FEU Web Project.";
}


// Form Validation

document.addEventListener("DOMContentLoaded", function(){

let form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let message = document.getElementById("message").value;

if(name === "" || email === "" || message === ""){

document.getElementById("formMessage").innerHTML =
"Please complete all fields.";

}else{

document.getElementById("formMessage").innerHTML =
"Message sent successfully!";

}

});

}

});