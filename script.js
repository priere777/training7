let timeLeft = 1500; 
let timerId = null;
let isWorkMode = true;
let completedCount = 0;

const display = document.getElementById('timer-display');
const statusLabel = document.getElementById('status-label');
const startBtn = document.getElementById('start-btn');
const countDisplay = document.getElementById('count-display');
const alarm = document.getElementById('alarm-sound');
const bgm = document.getElementById('bgm-sound');

bgm.volume = 0.3; 
alarm.volume = 0.1;

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function playBGM() {
    if (isWorkMode) {
        // 集中モードのときだけBGMを再生
        bgm.play().catch(e => console.log("BGM再生待ち..."));
    }
}

function toggleTimer() {
    if (timerId === null) {
        startBtn.textContent = "一時停止";
        playBGM();
        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft <= 0) { 
                finishSession(); 
            }
        }, 1000);
    } else {
        pauseTimer();
    }
}

function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
    startBtn.textContent = "スタート";
    if(!bgm.paused) {
        bgm.pause();
    }
}

function resetTimer() {
    pauseTimer();
    if (bgm.readyState >= 2) { 
        bgm.currentTime = 0; 
    }
    startWork();
}

function finishSession() {
    pauseTimer(); // 一旦タイマーとBGMを停止
    alarm.currentTime = 0; 
    alarm.play(); // 終了アラームを鳴らす
    
    document.body.style.opacity = "0.4";
    setTimeout(() => { document.body.style.opacity = "1"; }, 500);

    if (isWorkMode) {
        // 集中タイムが終わった場合
        completedCount++;
        countDisplay.textContent = completedCount;
        setTimeout(() => { 
            alert("集中タイム終了！OKを押すと5分休憩を自動で開始します。"); 
            startBreak(); 
            toggleTimer(); // 自動で休憩スタート
        }, 500); 
    } else {
        // 休憩タイムが終わった場合
        setTimeout(() => { 
            alert("休憩終了！OKを押すと25分集中タイムを自動で再開します。"); 
            startWork(); 
            toggleTimer(); // 自動で集中再開
        }, 500);
    }
}

function startWork() {
    isWorkMode = true;
    timeLeft = 1500; // 25分
    statusLabel.textContent = "集中タイム";
    document.body.classList.remove('break-mode');
    updateDisplay();
}

function startBreak() {
    isWorkMode = false;
    timeLeft = 300; // 5分
    statusLabel.textContent = "休憩タイム";
    document.body.classList.add('break-mode');
    updateDisplay();
    bgm.pause(); // 休憩中はBGMを止める
}

startBtn.addEventListener('click', toggleTimer);
document.getElementById('reset-btn').addEventListener('click', resetTimer);
updateDisplay();