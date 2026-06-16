// Menu de Hamburguer

let btn_openMenu = document.getElementById("open-menu");
let btn_closeMenu = document.getElementById("close_menu");  
let menu = document.getElementById("menu");
let overlay = document.getElementById("overlay");

// Menu de Contexto

let menuContexto = document.getElementById("context-menu");

btn_openMenu.addEventListener("click", () => {
    overlay.style.display = "block";
    menu.classList.add("aberto");
})
menu.addEventListener("click", () => {
    overlay.style.display = "none";
    menu.classList.remove("aberto");
})
btn_closeMenu.addEventListener("click", () => {
    overlay.style.display = "none";
    menu.classList.remove("aberto");
})
overlay.addEventListener("click", () => {
    overlay.style.display = "none";
    menu.classList.remove("aberto");
})

const island = document.getElementById("dynamic_island");

island.addEventListener("click", () => {
    notify();
})
function notify(){

  island.classList.add("open");

  setTimeout(() => {
    island.classList.remove("open");
  }, 4500);

}
island.addEventListener("mousedown", () => {
    setInterval(() => {
        // island.classList.add
    })
})
// Event Listener's
window.addEventListener("DOMContentLoaded", (e) => {
    menuContexto.style.display = "none"
})
window.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    menuContexto.classList.add("show");
    menuContexto.style.display = "flex"
    menuContexto.style.left = e.pageX + "px";
    menuContexto.style.top = e.pageY + "px";
})
window.addEventListener("click", (e) => {
        menuContexto.style.display = "none";
})