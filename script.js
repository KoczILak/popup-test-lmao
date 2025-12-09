let openButton = document.getElementById("openPopup");
let closeButton = document.getElementById("popupButton");

let popup = document.getElementById("popup");

openButton.onclick = function() {
    popup.style.display = "inline-block";
    setTimeout(() => {
        popup.style.transform = "scale(1)";
    }, 20);
}

closeButton.onclick = function() {
    popup.style.transform = "scale(0)";
    setTimeout(() => {
        popup.style.display = "none";
    }, 100);
}
