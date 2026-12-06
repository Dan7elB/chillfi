
// variables
const element = document.getElementById('element');
const background = document.getElementById('background');
const menu = document.getElementById('menu');
let mode;
var afk;

mode = "menu";
menu.style.backdropFilter = "blur(0px)";



function update(){
setTimeout(function(){
    
    switch (mode){
        case "menu":
            document.getElementById('settingsTitle').style.top = "0px";
            document.onmousemove = function(){
                if(mode =="settings"){clearTimeout(afk);}
                if(mode=="menu"){
                    clearTimeout(afk);
                    afk = setTimeout(function(){mode = "chill"},2000)
                }
                if(mode=="chill"){
                    mode="menu";
                    menu.style.transform = "scale(1)";
                    menu.style.opacity = "1";
                };
            }

            if(window.innerWidth >= 768 && XPx <= 75 && Y >= 80 && mode == "menu" || window.innerWidth >= 768 && XPx <= 125 && (window.innerHeight - YPx) <= 50 && mode == "menu" || window.innerWidth <= 768 && (window.innerHeight - YPx)  <= 90 && XPx  <= 150 && mode == "menu"){
                mode = "settings";
                document.getElementById("settings").style.left = "0px";
            }

            WTX = (window.innerWidth/2 - XPx) / -1000;
            WTY = (window.innerHeight/2 - YPx) / -1000;
            if(mode == "menu"){
                if(document.getElementById('parallaxINPUT').checked){
                    background.style.transform = 'translateX(' + (WTX) + 'vw) translateY(' + WTY + 'vh)';
                    element.style.transform = 'translateX(' + (WTX * 1.5) + 'vw) translateY(' + (WTY * 1.5) + 'vh)';
                }
                if(menuParallaxINPUT.checked)menu.style.transform = 'translateX(' + (WTX * 0.5) + 'vw) translateY(' + (WTY * 0.5) + 'vh)';

            }else{
                background.style.transform = 'translateX(0px) translateY(0px)';
                element.style.transform = 'translateX(0px) translateY(0px)';
                menu.style.transform = 'translateX(0px) translateY(0px)';
            }
            if(menu.style.backdropFilter == 'blur(0px)'){
                menu.style.backdropFilter = "blur(3px)";
            }

            break;


        case "settings":
            document.getElementById('settingsTitle').style.top = "100px";
            settingsUpdate();
            if(window.innerWidth >= 768 && XPx >= 500 && mode == "settings" || window.innerWidth <= 768 && Y <= 50 && mode == "settings"){
                if(window.innerWidth <= 768){
                    document.getElementById("settings").style.left = "-100vw";
                    mode = "menu";
                }else{
                    document.getElementById("settings").style.left = "-500px";
                    mode = "menu";
                }
            }
            console.log(menu.style.backdropFilter)
                if(menu.style.backdropFilter == 'blur(3px)'){
                    menu.style.backdropFilter = "blur(0px)";
                    console.log("ciao")
                }

            break;


        case "chill":
            menu.style.transform = "scale(1.15)";
            menu.style.opacity = "0";
            background.style.transform = 'translateX(0px) translateY(0px)';
            element.style.transform = 'translateX(0px) translateY(0px)';

    }
    update()
},1000/30)
}
update()

let X,XPx,Y,YPx;
document.addEventListener('mousemove', function(event){
    X = Math.floor((event.clientX / window.innerWidth) * 100);
    XPx = event.clientX;
    Y = Math.floor((event.clientY / window.innerHeight) * 100);
    YPx = event.clientY;
});



function settingsUpdate(){
    let posXElementINPUT = document.getElementById("posXElementINPUT").value / 10 + "vw";
    let posYElementINPUT = document.getElementById("posYElementINPUT").value / 10 + "vh";
    let sizeElementINPUT = document.getElementById("sizeElementINPUT").value;
    let rotateElementINPUT = document.getElementById("rotateElementINPUT").value / 2;
    let opacityElementINPUT = document.getElementById("opacityElementINPUT").value;
    let sizeBackgroundINPUT = document.getElementById("sizeBackgroundINPUT");
    let parallaxINPUT = document.getElementById("parallaxINPUT");
    let menuParallaxINPUT = document.getElementById("menuParallaxINPUT");

    element.style.left = posXElementINPUT;
    element.style.top = posYElementINPUT;
    element.style.rotate = rotateElementINPUT + "deg";

    element.style.width = sizeElementINPUT + "px";
    element.style.opacity = opacityElementINPUT / 100;
    (sizeBackgroundINPUT.checked) ? document.getElementById("background").style.backgroundSize = 'contain': document.getElementById("background").style.backgroundSize = 'cover';

    if(parallaxINPUT.checked){
        background.style.width = '105vw';
        background.style.height = '105vh';
        element.style.width = +sizeElementINPUT + (window.innerWidth / 100 * 0.5) + "px";
    }else{
        background.style.width = '100vw';
        background.style.height = '100vh';
        element.style.width = +sizeElementINPUT - (window.innerWidth / 100 * 0.5) + "px";
    }
}
settingsUpdate();