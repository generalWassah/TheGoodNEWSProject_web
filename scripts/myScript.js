let myInput = document.getElementById("input");
let button = document.getElementById("button");
let ul = document.querySelector("ul");

function inputValue() {
    return input.value;
}

function createListElement() {
    let li = document.createElement("li");
    li.appendChild(document.createTextNode(myInput.value));
    ul.appendChild(li);
    input.value = "";
}

button.addEventListener("click", function () {
    if (inputValue() !== "") {
        createListElement();
    }

});

input.addEventListener("keypress", function (event) {
    if (inputValue() !== "" && event.keyCode == 13) {
        createListElement();
    }

});

// Arrow functions
const addArrow = (a,b) => a+b;

// Traditional function
function add(a,b){
return a+b;
}