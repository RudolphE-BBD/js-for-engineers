
let main = document.getElementsByClassName("main").item(0);
let console = document.getElementsByClassName("console").item(0);

function addTo(parent){
    return (elementToAdd) => 
        parent.appendChild(elementToAdd);
}

function makeLog(toLog){
    let newElement = document.createElement("p");
    newElement.textContent=toLog;
    return newElement;
}

console.log = (string) => addTo(console)(makeLog(string));

console.log("Hello world");

let input = document.createElement("input");


/**
 * What is the DOM?
 * document.querySelector, addEventListener
 * Event handling basics 
 */


