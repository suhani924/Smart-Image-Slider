let data = [
    { img: "img/kiwi.jpg", caption: "First Image" },
    { img: "img/strawberries.jpeg", caption: "Second Image" },
    { img: "img/oranges.jpg", caption: "Third Image" }
];

let index = 0;
let autoPlay = null;

function show(i) {
    document.getElementById("mainImg").src = data[i].img;
    document.getElementById("capBox").innerHTML = "Caption: " + data[i].caption;
    document.getElementById("countBox").innerHTML = "Slide " + (i+1) + " / " + data.length;
    document.getElementById("msg").innerHTML = "";
}

function next() {
    if (index < data.length - 1) {
        index++;
    } else {
        document.getElementById("msg").innerHTML = "No more slides ahead";
    }
    show(index);
}

function prev() {
    if (index > 0) {
        index--;
    } else {
        document.getElementById("msg").innerHTML = "This is the first slide";
    }
    show(index);
}

function add() {
    let u = document.getElementById("newURL").value;
    let c = document.getElementById("newCap").value;

    if (u.trim() === "" || c.trim() === "") {
        alert("Both fields required");
        return;
    }

    data.push({ img: u, caption: c });

    document.getElementById("newURL").value = "";
    document.getElementById("newCap").value = "";

    index = data.length - 1;
    show(index);
}

function autoStart() {
    autoStop();  
    autoPlay = setInterval(() => {
        if (index === data.length - 1) {
            index = 0;
        } else {
            index++;
        }
        show(index);
    }, 2500);
}

function autoStop() {
    clearInterval(autoPlay);
}

show(0);
