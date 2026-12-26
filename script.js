
// variables
const element = document.getElementById('element');
const background = document.getElementById('background');
const menu = document.getElementById('menu');
const settings = document.getElementById('settings');
let mode;
var afk;

mode = "menu";
menu.style.backdropFilter = "blur(0px)";


// parallax effect
let X,XPx,Y,YPx;
document.addEventListener('mousemove', function(event){
    X = Math.floor((event.clientX / window.innerWidth) * 100);
    XPx = event.clientX;
    Y = Math.floor((event.clientY / window.innerHeight) * 100);
    YPx = event.clientY;"0px"
});

// Settings
function settingsUpdate(){
    let posXElementINPUT = document.getElementById('posXElementINPUT').value / 10 + "vw";
    let posYElementINPUT = document.getElementById('posYElementINPUT').value / 10 + "vh";
    let sizeElementINPUT = document.getElementById('sizeElementINPUT').value + "px";
    let rotateElementINPUT = document.getElementById('rotateElementINPUT').value / 2 + "deg";
    let opacityElementINPUT = document.getElementById('opacityElementINPUT').value / 100;
    let sizeBackgroundINPUT = document.getElementById('sizeBackgroundINPUT');
    let parallaxINPUT = document.getElementById('parallaxINPUT');
    let menuParallaxINPUT = document.getElementById('menuParallaxINPUT');

    // Element
    element.style.transform = `translate(${posXElementINPUT}, ${posYElementINPUT}) rotate(${rotateElementINPUT})`;
    element.style.width = sizeElementINPUT;
    element.style.opacity = localStorage.getItem("Opacity");

    // Background
    (sizeBackgroundINPUT.checked) ? background.style.backgroundSize = "contain": background.style.backgroundSize = "cover";

    // Both
    if(parallaxINPUT.checked){
        background.style.width = "105vw";
        background.style.height = "105vh";
        element.style.width = +sizeElementINPUT + (window.innerWidth / 100 * 0.5) + "px";
    }else{
        background.style.width = "100vw";
        background.style.height = "100vh";

        element.style.width = +sizeElementINPUT - (window.innerWidth / 100 * 0.5) + "px";
    }
}
settingsUpdate();



// Main
function update(){
setTimeout(function(){
    switch (mode){

        case 'menu':
            document.getElementById('settingsTitle').style.top = "0px";

            // Entering Chill mode
            document.onmousemove = function(){
                if(mode == 'settings'){clearTimeout(afk);}
                if(mode == 'menu'){
                    clearTimeout(afk);
                    afk = setTimeout(function(){
                        mode = "chill"
                        background.style.transform = "translate(0px)";
                        element.style.top = "0px";
                        element.style.left = "0px";
                        menu.style.transform = "translate(0px)";
                    },2000);
                }
                if(mode == 'chill'){
                    mode = "menu";
                    menu.style.transform = "scale(1)";
                    menu.style.opacity = "1";
                    localStorage.setItem("Opacity", "0.5");
                }
            }

            // Parallax effect
            WTX = (window.innerWidth/2 - XPx) / -1000;
            WTY = (window.innerHeight/2 - YPx) / -1000;
            if(mode == 'menu'){
                if(parallaxINPUT.checked){
                    background.style.transform = `translate(${WTX}vw, ${WTY}vh)`;
                    element.style.top = (WTY * 1.5) + "vh";
                    element.style.left = (WTX * 1.5) + "vw";
                }
                if(menuParallaxINPUT.checked) menu.style.transform = `translate(${(WTX * 0.5)}vw, ${(WTY * 0.5)}vh)`;
            }
            

            if(menu.style.backdropFilter == 'blur(0px)') menu.style.backdropFilter = "blur(3px)";

            // Transition to Settings
            if(window.innerWidth >= 768 && XPx <= 75 && Y >= 80 && mode == 'menu' || window.innerWidth >= 768 && XPx <= 125 && (window.innerHeight - YPx) <= 50 && mode == 'menu' || window.innerWidth <= 768 && (window.innerHeight - YPx) <= 90 && XPx <= 150 && mode == 'menu'){
                mode = "settings";
                settings.style.left = "0px";
                background.style.transform = "translate(0px)";
                element.style.top = "0px";
                element.style.left = "0px";
                menu.style.transform = "translate(0px)";
            }

            break


        case 'settings':
            document.getElementById('settingsTitle').style.top = "100px";
            
            settingsUpdate();


            if(menu.style.backdropFilter == 'blur(3px)') menu.style.backdropFilter = "blur(0px)";

            // Transition to Menu
            if(window.innerWidth >= 768 && XPx >= 500 && mode == 'settings' || window.innerWidth <= 768 && Y <= 50 && mode == 'settings'){
                (window.innerWidth <= 768) ? settings.style.left = "-100vw" : settings.style.left = "-500px";
                mode = "menu";
            }

            break


        case 'chill':
            menu.style.transform = "scale(1.15)";
            menu.style.opacity = "0";

    }
    update()
},1000/30)
}
update()


/*
How i make different modes: (spaces for every different code unless it's the same thing)

-style or whatever to apply to transition the mode
-main things that the mode does
*2 spaces instead of 1*
-transition for other modes and other thing/styles

*/
