
const startButton = document.getElementById("startButton");
const timerDisplay = document.getElementById("timer");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");

let timeLeft = 1800;
let timer;
let isRunning = false;

function updateDisplay(){
    const minutes = Math.floor(timeLeft/60);
    const seconds = timeLeft%60;
        timerDisplay.textContent = 
            String(minutes).padStart(2,"0") + ":" +
            String(seconds).padStart(2,"0");
}

startButton.addEventListener("click", () =>{
    if(isRunning) return;

    isRunning = true;


    timer = setInterval(() => {
          if (timeLeft <= 0) {
            clearInterval(timer);
            timerDisplay.textContent = "Times up!";
            isRunning = false;
            return;
          }

          updateDisplay();
          timeLeft--;
    
    }, 1000);
});

pauseButton.addEventListener("click", () =>{
    clearInterval(timer);
    isRunning = false;
});

resetButton.addEventListener("click", () => {
    isRunning = false;
    clearInterval(timer);
    timeLeft = 900;
    updateDisplay();
});