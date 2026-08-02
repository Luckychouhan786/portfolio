const text = [
    "Web Developer",
    "Python Programmer",
    "C Programmer"
];

let index = 0;

setInterval(() => {
    document.getElementById("typing").textContent = text[index];
    index++;

    if(index >= text.length){
        index = 0;
    }

},2000);