let timer = false
let startTime = 0
let elapsed = 0
let interval

const startBtn = document.getElementById("startBtn")
const resetBtn = document.getElementById("resetBtn")
const lapBtn = document.getElementById("lapBtn")
const display = document.getElementById("display")
const laps = document.getElementById("laps")

startBtn.addEventListener("click", startStop)
resetBtn.addEventListener("click", resetWatch)
lapBtn.addEventListener("click", lapTime)

function startStop() {
  if (!timer) {
    timer = true
    startTime = Date.now() - elapsed
    interval = setInterval(updateTime, 1000)
    startBtn.innerText = "Pause"
    startBtn.style.background = "linear-gradient(45deg, #00b09b, #96c93d)"
  } else {
    timer = false
    clearInterval(interval)
    elapsed = Date.now() - startTime
    startBtn.innerText = "Start"
    startBtn.style.background = "linear-gradient(45deg, #ff416c, #ff4b2b)"
  }
}

function updateTime() {
  elapsed = Date.now() - startTime
  let totalSeconds = Math.floor(elapsed / 1000)
  let h = Math.floor(totalSeconds / 3600)
  let m = Math.floor((totalSeconds % 3600) / 60)
  let s = totalSeconds % 60
  display.innerText =
    `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`
}

function resetWatch() {
  timer = false
  clearInterval(interval)
  elapsed = 0
  display.innerText = "00:00:00"
  laps.innerHTML = ""
  startBtn.innerText = "Start"
  startBtn.style.background = "linear-gradient(45deg, #ff416c, #ff4b2b)"
}

function lapTime() {
  if (timer) {
    let li = document.createElement("li")
    li.innerText = `Lap: ${display.innerText}`
    laps.appendChild(li)
  }
}
