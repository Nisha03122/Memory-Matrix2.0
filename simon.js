let gameseq =[];
let userseq = [];
let btns = ["red","blue","yellow","purple"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
document.addEventListener("keypress" , function(){
    if(started == false){
        console.log("game started");
        started = true;
        levelup();
    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },1000);
}
function levelup(){
    userseq = [];
    level ++;
    h2.innerText = `Level ${level}`;
    let randIdx =Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameseq.push(randColor);
    btnFlash(randBtn);
}
function check(idx){
    if(userseq[idx] === gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        h2.innerHTML = `game over!  your score is <b>${level}</b> <br>lets start again.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150);
        reset();
    }
    
}
function btnPress(){
    console.log(this);
    let btn1 = this;
    btnFlash(btn1);
    userColor = btn1.getAttribute("id");
    console.log(userColor);
    userseq.push(userColor);
    check(userseq.length-1);

}
let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}
function reset(){
    started = false;
    gameseq = [];
    userseq =[];
    level = 0;
}