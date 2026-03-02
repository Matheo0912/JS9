const colors = ["AliceBlue", "AntiqueWhite", "Aqua", "Aquamarine", "Azure", "Beige", "Bisque", "Black", "BlanchedAlmond", "Blue", "BlueViolet", "Brown", "BurlyWood", "CadetBlue", "Chartreuse", "Chocolate", "Coral", "CornflowerBlue", "Cornsilk", "Crimson", "Cyan", "DarkBlue", "DarkCyan", "DarkGoldenRod", "DarkGray", "DarkGrey", "DarkGreen", "DarkKhaki", "DarkMagenta", "DarkOliveGreen", "DarkOrange", "DarkOrchid", "DarkRed", "Crimson", "DarkSalmon", "DarkSeaGreen", "DarkSlateBlue", "DarkSlateGray", "DarkSlateGrey", "DarkTurquoise", "DarkViolet", "DeepPink", "DeepSkyBlue", "DimGray", "Pink", "HotPink", ]

let input = document.getElementById("text");

let box1 = document.getElementById("box1");

let color1 = document.getElementById("color1")

let color2 = document.getElementById("color2")

let box2 = document.getElementById("box2")

document.getElementById("button1").addEventListener("click", function () {
    box1.style.backgroundColor = input.value;
    color1.textContent = input.value;
    input.style.backgroundColor = input.value;
    console.log(input.value);
    
})

document.getElementById("text").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        box1.style.backgroundColor = input.value;
        color1.textContent = input.value;
        input.style.backgroundColor = input.value;
        input.value = "";
    }
})

document.getElementById("button2").addEventListener("click", function () {
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    console.log(randomColor);
    box2.style.backgroundColor = randomColor;
    color2.textContent = randomColor;
    input.style.backgroundColor = randomColor;
})

let button3 = document.getElementById("button3").addEventListener("click", function () {
    location.reload();
    input.value = "";
})