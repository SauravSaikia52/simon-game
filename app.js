let gameSeq=[];
let userSeq=[];
let startGame=false;
let level=0;
let h2=document.querySelector("h2");
let color=["red","yellow","green","blue"];
let allDiv=document.querySelectorAll(".box");
document.addEventListener("keypress",()=>{
    if(!startGame){
      console.log("game start");
      startGame=true;
      levelUp();
    }
});

function btnFlash(btn) {
   btn.classList.add("flash");
   setTimeout(function(){
    btn.classList.remove("flash");
   },200)
}

function levelUp() {
  level++;
  userSeq=[];
  h2.innerText=`Level ${level}`;
  let random=Math.floor(Math.random()*4);
  let randomColor=color[random];
  gameSeq.push(randomColor);
  console.log(gameSeq);
  let ranBtn=document.querySelector(`.${randomColor}`);
  btnFlash(ranBtn);
}

function checkAns(idx) {
  if(userSeq[idx]===gameSeq[idx]) {
    if(userSeq.length==gameSeq.length){
      setTimeout(levelUp,1000);
    }
  }
  else {
      h2.innerHTML=`Game Over! your score was <b>${level}</b> <br> Press any key to start`;
      document.querySelector("body").style.backgroundColor="red";
      setTimeout(function() {
         document.querySelector("body").style.backgroundColor="white";
      },150);
      reset();
  }
}

function divPress() {
  let btn=this;
  btnFlash(btn);
  let userColor=btn.getAttribute("id");
  userSeq.push(userColor);
  checkAns(userSeq.length-1);

}

for(btn of allDiv) {
  btn.addEventListener("click",divPress); 
}

function reset() {
  startGame=false;
  level=0;
  gameSeq=[];
  userSeq=[];
}