


document.addEventListener("DOMContentLoaded", () => {


const fastButton = document.getElementById("fastButton");
const slowButton = document.getElementById("slowButton");




if(fastButton){
  fastButton.addEventListener("click", () => {
    console.log("Fast clicked");
    
    window.location.href = "fast.html";
  });
}


if (slowButton) {
  slowButton.addEventListener("click", () => {
  console.log("Slow Clicked")
  window.location.href = "slow.html";
  });
}

});




/*startButton.addEventListener("click", () =>{
    clearInterval(timer);

    timer = setInterval(() => {
        const minutes = Math.floor(timeLeft/60);
        const seconds = timeLeft%60;
        timerDisplay.textContent = 
            String(minutes).padStart(2,"0") + ":" +
            String(seconds).padStart(2,"0");

        timeLeft--;

        
          if (timeLeft <= 0) {
          
            clearInterval(timer);
            timerDisplay.textContent = "Times up!";
          }

    
    }, 1000);
});*/
