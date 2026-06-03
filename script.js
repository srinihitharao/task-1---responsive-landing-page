const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}
else{
navbar.classList.remove("scrolled");
}

});

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

if(navLinks.style.display==="flex"){
navLinks.style.display="none";
}
else{
navLinks.style.display="flex";
navLinks.style.flexDirection="column";
navLinks.style.position="absolute";
navLinks.style.top="80px";
navLinks.style.right="20px";
navLinks.style.background="#ff6b00";
navLinks.style.padding="20px";
navLinks.style.borderRadius="10px";
}

});