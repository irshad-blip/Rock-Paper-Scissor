let userScore=0;
let compScore=0;                                                     //1

const choices = document.querySelectorAll(".choice");                //2
const msg=document.querySelector("#msg");

const userScorePara = document.querySelector("#user");
const compScorePara = document.querySelector("#comp");                //9


const genCompChoice=()=>{                                         
    const options = ["rock", "paper", "scissor"];                    //5
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawGame = () =>{
    msg.innerText = " Game Draw, Play again";                        //8
    msg.style.backgroundColor= "blue";
};

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;                                     //7
        msg.innerText= `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lost. ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor = "red";
    };
};

const playGame = (userChoice) =>{
    const compChoice = genCompChoice();                              //4
    
    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false:true;
        }else if(userChoice === "paper"){                             //6
            userWin = compChoice === "scissor" ? false:true;          
        }else if(userChoice === "scissor"){
            userWin = compChoice === "rock" ? false:true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");                 //3
        playGame(userChoice);
    });
});