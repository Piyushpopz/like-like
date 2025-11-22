 var icon = document.querySelector("#container")
 var love = document.querySelector("i")
var txt = document.querySelector("h6")
var tot = document.querySelector("p")
var bob = document.querySelector("#chat")

icon.addEventListener("dblclick", function () {

    // 1️⃣ First show the <i> tag (love)
    love.style.transform = 'translate(-50%, -50%) scale(2)';

    setTimeout(function () {
        // hide love after 500ms
        love.style.transform = 'translate(-50%, -50%) scale(0)';
    }, 500);

    setTimeout(function () {
        txt.style.transform = 'translate(-50%, -50%) scale(1.75)';

        setTimeout(function () {
            txt.style.transform = 'translate(-50%, -50%) scale(0)';
        }, 1000); // h6 stays visible for 1 second

         setTimeout(function () {
        bob.style.opacity = '0.8';

        setTimeout(function () {
            bob.style.opacity = '0';
        }, 4000);

        
         setTimeout(function () {
        tot.style.opacity = '0.8';

        setTimeout(function () {
            tot.style.opacity = '0';
        }, 3000);
    }, 700); }, 1000)})})
