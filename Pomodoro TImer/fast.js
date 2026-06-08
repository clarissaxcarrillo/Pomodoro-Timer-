
const startButton = document.getElementById("startButton");
const timerDisplay = document.getElementById("timer");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");
const backButton = document.getElementById("backButton");
const pothosFrame = document.getElementById("pothosFrame");

let timeLeft = 900;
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
          updateImage();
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
    pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-0.png";
});

backButton.addEventListener("click", () => {
    window.location.href = "index.html";
});

function updateImage(){
    if (timeLeft > 750) {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-0.png";
    } else if (timeLeft > 600) {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-1.png";
    } else if (timeLeft > 450) {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-2.png";
    } else if (timeLeft > 300) {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-3.png";
    } else if (timeLeft > 150) {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-4.png";
    } else if (timeLeft > 1) {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-5.png";
    } else {
        pothosFrame.src = "plant-frames/pothos-frames/pixil-frame-6.png";
    }
}
