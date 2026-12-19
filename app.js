let winningLine = document.querySelector("#winning-line");
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; 
let count = 0; 

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();

  winningLine.classList.remove("show");

  document.querySelector("main").classList.remove("hide");
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner = (winner, pattern) => {

  disableBoxes();

  let firstBox = boxes[pattern[0]];
  let lastBox = boxes[pattern[2]];

  let gameRect = document.querySelector(".game").getBoundingClientRect();
  let firstRect = firstBox.getBoundingClientRect();
  let lastRect = lastBox.getBoundingClientRect();

  let x1 = firstRect.left - gameRect.left + firstRect.width / 2;
  let y1 = firstRect.top - gameRect.top + firstRect.height / 2;

  let x2 = lastRect.left - gameRect.left + lastRect.width / 2;
  let y2 = lastRect.top - gameRect.top + lastRect.height / 2;

  let length = Math.hypot(x2 - x1, y2 - y1);
  let angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

  winningLine.style.width = length + "px";
  winningLine.style.left = x1 + "px";
  winningLine.style.top = y1 + "px";
  winningLine.style.setProperty("--angle", angle + "deg");

  winningLine.classList.remove("show");

  void winningLine.offsetWidth;

  winningLine.classList.add("show");
  setTimeout(() => {
  document.querySelector("main").classList.add("hide");

  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
}, 600);
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val, pattern);
        return true;
      }
    }
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);