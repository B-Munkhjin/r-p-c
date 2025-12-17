const rock = document.getElementById('rock');
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
const text = document.getElementById('text');
const userScoreElement = document.getElementById('userScore')
const comScoreElement = document.getElementById('comScore')

let userScore=0;
let comScore=0
const turn = (choice) => {
    const computerChoice = comChoice()
    if (computerChoice===choice){
        text.innerHTML = " Tie! "
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    } if( computerChoice==="rock" && choice==="scissors"){
        text.innerHTML = "Better luck next time!"
        comScore++
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    } if(computerChoice==="paper" && choice==="scissors"){
        text.innerHTML = "CONGRATS!"
        userScore++
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    } if(computerChoice==="rock" && choice==="paper"){
        text.innerHTML = "CONGRATS!"
        userScore++
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    } if( computerChoice==="paper" && choice==="rock"){
        text.innerHTML = "Better luck next time!"
        comScore++
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    } if( computerChoice==="scissors" && choice==="paper"){
        text.innerHTML = "Better luck next time!"
        comScore++
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    } if (computerChoice==="scissors" && choice==="rock"){
        text.innerHTML = "CONGRATS!"
        userScore++
        userScoreElement.innerHTML = userScore
    comScoreElement.innerHTML= comScore
    }
    if (userScore===3){
        text.innerHTML = "You won. Wanna play again?";
        rock.disabled = true
        paper.disabled = true
        scissors.disabled = true
        return
        
    }
    if (comScore===3){
        text.innerHTML = "You lost. Wanna play again?";
        rock.disabled = true
        paper.disabled = true
        scissors.disabled = true
        return
    }
    console.log("You:",choice,", Com:",computerChoice)
}
const comChoice = () => {
    const ramdomChoiceIndex = Math.floor(Math.random() * 3) //index
 
    const choices = ['rock', 'paper','scissors']
 
    let computerChoice = choices[ramdomChoiceIndex]
 
    return computerChoice
}