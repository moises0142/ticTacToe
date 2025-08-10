let body = document.querySelector("body");

function gameBoard(){
    
} 
let askButton = document.createElement("button");
askButton.textContent="hello";
askButton.classList.add("askButton");
body.appendChild(askButton);

let gameContainer = document.createElement("div");
body.appendChild(gameContainer);

let rowDiv=[];
fillRow();

function fillRow(){
    for(let i=0; i<4; i++){
        rowDiv.push(i);
    }

}

rowDiv.forEach(createCol);

function createCol(el){
    let i =0;
    while(i<4 ){
        let colDiv = document.createElement("div");
        colDiv.className=("rowDivStyle");
        gameContainer.appendChild(colDiv);
        i++
    } 

}