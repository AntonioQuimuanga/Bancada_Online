let profile_photo_box = document.getElementById("profile_photo_box");
let profile_photo = document.getElementById("profile_photo");
let error_message = document.getElementById("error_message");
let photo_context_menu = document.getElementById("photo_context_menu");

profile_photo_box.addEventListener("click", (e) => {
    photo_context_menu.style.display = "flex"
    gsap.from(photo_context_menu, {
        opacity: .5,
        duration: .25,
        scale: .8,
    })
    gsap.from(".item",{
            x: -200,
            opacity: .5,
            duration: .5,
            scale: .9,
            stagger:{
                amount: .33,
            },
        });
    photo_context_menu.style.display = "flex";
    photo_context_menu.style.left = e.pageX + "px";
    photo_context_menu.style.top = e.pageY + "px";
})

error_message.addEventListener("click", () => {
    
})

// profile_photo.src = profile_photo.src;
profile_photo_box.addEventListener("mouseenter", () =>{
    console.log("clicado")
    if (profile_photo.src == " ") {
        profile_photo_box.style.background = "#00ffff"
    }
})
window.addEventListener("click", () => {
    if (photo_context_menu.style.opacity >= 1) {
        photo_context_menu.style.display = "none"
    }
})
window.addEventListener("DOMContentLoaded", () => {
    photo_context_menu.style.display = "none";
})