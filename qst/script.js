let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [
  [0, 1, 2], // Row 1
  [3, 4, 5], // Row 2
  [6, 7, 8], // Row 3

  [0, 3, 6], // Column 1
  [1, 4, 7], // Column 2
  [2, 5, 8], // Column 3

  [0, 4, 8], // Main Diagonal
  [2, 4, 6]  // Anti Diagonal
];

const resetGame = () => {
    turnO = true;
    enableBox();
    msgContainer.classList.add("hide");
}


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // console.log("box was clicked");
        if(turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
             box.innerText = "X";
             turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });

});

const disabledBox = () => {
    for (let box of boxes){
        box.disabled = true;
    }
};


const enableBox = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBox();
}

 const checkWinner = () => {
        for (let pattern of winPatterns) {
            console.log(pattern[0],pattern[1],pattern[2]);
            console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText);

            let pos1Val = boxes[pattern[0]].innerText;
            let pos2Val = boxes[pattern[1]].innerText;
            let pos3Val = boxes[pattern[2]].innerText;

            if(pos1Val != "" && pos2Val != "" && pos3Val != "" ){
                if(pos1Val === pos2Val && pos2Val === pos3Val) {
                    // console.log("winner", pos1Val);
                    
                    showWinner(pos1Val);
                }
            }
        }
 };


newGameBtn.addEventListener("click" , resetGame)
reset.addEventListener("click" , resetGame)