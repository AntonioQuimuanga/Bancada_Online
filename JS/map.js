let map = document.getElementById("map");
let wrapper = document.getElementById("map-wrapper");

// Variável responsável pelo Menu de contexto da Abba Mapa
let menuContexto = document.getElementById("context-menu");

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
let state = {
    x: 0,
    y: 0,
    scale: 1,
    dragging: false,
    startX: 0,
    startY: 0,
    lastTap: 0,
    touchMode: false,
    longPressTimer: null,
    doubleTapHold: false,
    zoomStartY: 0
};

function updateTransform(){
    map.style.transform =
        `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
}

updateTransform();


// ===============================
// DRAG / PAN
// ===============================

wrapper.addEventListener("pointerdown", (e)=>{

    hideMenu();

    state.dragging = true;

    wrapper.style.cursor = "grabbing";

    state.startX = e.clientX - state.x;
    state.startY = e.clientY - state.y;

    // MOBILE LONG PRESS
    if(e.pointerType === "touch"){

        state.longPressTimer = setTimeout(()=>{
            openMenu(e.clientX, e.clientY);
        }, 2000);

    }

});


wrapper.addEventListener("pointermove", (e)=>{

    if(state.doubleTapHold){

        const delta = state.zoomStartY - e.clientY;

        state.scale += delta * 0.005;

        state.scale = clamp(state.scale, 0.5, 5);

        state.zoomStartY = e.clientY;

        updateTransform();

        return;
    }

    if(!state.dragging) return;

    state.x = e.clientX - state.startX;
    state.y = e.clientY - state.startY;

    updateTransform();

});


wrapper.addEventListener("pointerup", ()=>{

    state.dragging = false;
    wrapper.style.cursor = "grab";

    clearTimeout(state.longPressTimer);

    state.doubleTapHold = false;

});


// ===============================
// DOUBLE CLICK ZOOM DESKTOP
// ===============================

wrapper.addEventListener("dblclick", (e)=>{

    zoomAt(e.clientX, e.clientY, 1.25);

});


// ===============================
// SINGLE CLICK PIN
// ===============================

wrapper.addEventListener("click", (e)=>{

    if(e.detail > 1) return;

    const rect = map.getBoundingClientRect();

    const x = (e.clientX - rect.left) / state.scale;
    const y = (e.clientY - rect.top) / state.scale;

    createPin(x, y);

});


// ===============================
// CONTEXT MENU DESKTOP
// ===============================

wrapper.addEventListener("contextmenu", (e)=>{

    e.preventDefault();

    openMenu(e.clientX, e.clientY);

});


// ===============================
// TOUCH PINCH ZOOM
// ===============================

let pinchStartDistance = null;

wrapper.addEventListener("touchmove", (e)=>{

    if(e.touches.length === 2){

        clearTimeout(state.longPressTimer);

        const d = distance(
            e.touches[0],
            e.touches[1]
        );

        if(!pinchStartDistance){
            pinchStartDistance = d;
        }

        const zoom = d / pinchStartDistance;

        state.scale *= zoom;

        state.scale = clamp(state.scale, 0.5, 5);

        pinchStartDistance = d;

        updateTransform();

    }

}, { passive:false });


wrapper.addEventListener("touchend", ()=>{

    pinchStartDistance = null;

});


// ===============================
// DOUBLE TAP HOLD ZOOM MOBILE
// ===============================

wrapper.addEventListener("touchstart", (e)=>{

    const now = Date.now();

    const delta = now - state.lastTap;

    if(delta < 300){

        state.doubleTapHold = true;
        state.zoomStartY = e.touches[0].clientY;

    }

    state.lastTap = now;

});


// ===============================
// MOUSE WHEEL ZOOM
// ===============================

wrapper.addEventListener("wheel", (e)=>{

    e.preventDefault();

    const zoom = e.deltaY < 0 ? 1.1 : 0.9;

    zoomAt(e.clientX, e.clientY, zoom);

}, { passive:false });


// ===============================
// FUNCTIONS
// ===============================

function createPin(x, y){

    const pin = document.createElement("div");

    pin.className = "pin";

    pin.style.left = `${x}px`;
    pin.style.top = `${y}px`;

    map.appendChild(pin);

}


function openMenu(x, y){

    menu.style.display = "block";

    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;

}


function hideMenu(){

    menu.style.display = "none";

}


document.addEventListener("click", (e)=>{

    if(!menu.contains(e.target)){
        hideMenu();
    }

});


function clamp(value, min, max){

    return Math.max(min, Math.min(max, value));

}


function distance(t1, t2){

    return Math.hypot(
        t2.clientX - t1.clientX,
        t2.clientY - t1.clientY
    );

}


function zoomAt(cx, cy, factor){

    const prevScale = state.scale;

    state.scale *= factor;

    state.scale = clamp(state.scale, 0.5, 5);

    const scaleChange = state.scale / prevScale;

    state.x = cx - (cx - state.x) * scaleChange;
    state.y = cy - (cy - state.y) * scaleChange;

    updateTransform();

}