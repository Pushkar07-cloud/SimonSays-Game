let gameseq = [];
let userseq = [];
let start = false;
let level = 0;
let h3 = document.querySelector("h3");
let btns = ["yellow", "red", "green", "purple"];
let btn = document.querySelector("button");
document.addEventListener("keypress", function () {
  if (start == false) {
    console.log("game started");
    start = true;
    levelup();
  }
});

function btnflash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}
function userflash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}

function levelup() {
  userseq = [];
  level++;
  h3.innerText = `level ${level}`;
  let randindex = Math.floor(Math.random() * 4);
  let randcolor = btns[randindex];
  gameseq.push(randcolor);
  let randbtn = document.querySelector(`.${randcolor}`);
  btnflash(randbtn);
}

function checkans(index) {
  if (userseq[index] === gameseq[index]) {
    if (userseq.length == gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h3.innerHTML = `Game over!! Your Score Was <b>${level}</b> <br> Press Any Key To Restart Please`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 200);
    reset();
  }
}

function btnpress() {
  let finalbtn = this;
  userflash(finalbtn);
  usercolor = finalbtn.getAttribute("id");
  userseq.push(usercolor);
  checkans(userseq.length - 1);
}

allBtns = document.querySelectorAll(".btn");
for (let i of allBtns) {
  i.addEventListener("click", btnpress);
}

function reset() {
  start = false;
  gameseq = [];
  userseq = [];
  level = 0;
}
