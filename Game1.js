let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let Newgamebtn = document.querySelector(".new");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let turn0 = true;

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turn0) {
            box.style.color="blue";
            box.innerText = "X";
            turn0 = false;
        } else {
            box.style.color="red";
            box.innerText = "O";
            turn0 = true;
        };
        box.disabled = true;

        checkwinner();
    });
});

const disablebox = () => {
    for(box of boxes) {
        box.disabled = true;
    }    
};
const enablebox = () => {
    for(box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }    
};


const ShowWinner = (Winner) => {
    msg.innerText = `Congratulations, winner is ${Winner}`;
    msgcontainer.classList.remove("hide");
    disablebox();
};

const checkwinner = () => {
    for (let pattern of winpatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        
        if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                ShowWinner(pos1Val);
            }  
        }
    }
};

const resetgame = () => {
    turn0 = true;
    enablebox();
    msgcontainer.classList.add("hide");
};

Newgamebtn.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);