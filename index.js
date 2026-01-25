const calcBtn = document.getElementById("calc-btn");
const wakeUpHoursDiv = document.getElementById("wakeup-hours-div");
const resultSection = document.getElementById("result-section");
const promptSection = document.getElementById("prompt-section");
const returnBtn = document.getElementById("return-btn");
const refreshBtn = document.getElementById("refresh-btn");
const imageContainer = document.getElementById("img-container");

function calcWakeUpTimes() {
  const fallAsleepTime = new Date();
  fallAsleepTime.setMinutes(fallAsleepTime.getMinutes() + 14);

  const wakeUpTime = new Date(fallAsleepTime);
  wakeUpHoursDiv.innerHTML = "";

  for (let i = 1; i <= 6; i++) {
    wakeUpTime.setMinutes(wakeUpTime.getMinutes() + 90);
    const timeString = wakeUpTime.toLocaleTimeString("en-US", {
      timeStyle: "short",
    });

    const cycleDiv = document.createElement("div");
    cycleDiv.setAttribute("class", "cycle");
    cycleDiv.setAttribute("id", `cycle-${i}`);
    cycleDiv.textContent = timeString;
    wakeUpHoursDiv.appendChild(cycleDiv);
  }

  promptSection.classList.add("hidden");
  imageContainer.classList.add("hidden");
  resultSection.classList.remove("hidden");
}

function goBack() {
  promptSection.classList.remove("hidden");
  imageContainer.classList.remove("hidden");
  resultSection.classList.add("hidden");
}

calcBtn.onclick = calcWakeUpTimes;
returnBtn.onclick = goBack;
refreshBtn.onclick = calcWakeUpTimes;
