let startTime;
let interval;
let minutesToAlert = 1;
let minutesToAdrenaline = 2;

let btn = document.querySelector('.btn');

btn.addEventListener('click', () => {
    if (btn.textContent === 'Iniciar') {
        startTimer();
        btn.textContent = 'Parar';
    } else {
        stopTimer();
        btn.textContent = 'Iniciar';
    }
});

function startTimer(){
    clearInterval(interval);

    let minute = document.querySelector('.minute');
    let second = document.querySelector('.second');
    let millisecond = document.querySelector('.millisecond');
    startTime = Date.now();

    interval = setInterval(() => {
        const elapsed = Date.now() - startTime;

        const milliseconds = elapsed % 1000;
        const seconds = Math.floor(elapsed / 1000) % 60;
        const minutes = Math.floor(elapsed / 60000);

        minute.textContent = String(minutes).padStart(2, '0');
        second.textContent = String(seconds).padStart(2, '0');
        millisecond.textContent = String(milliseconds).padStart(3, '0');

        if (minutes === minutesToAlert && seconds === 0) {
            document.body.style.backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
            minutesToAlert += 2; 
            console.log(minutesToAlert)
            let logAlert = document.createElement('li');
            logAlert.textContent += `Troca de massagista: ${new Date().toLocaleTimeString()}`;
            logList.appendChild(logAlert);

            changeMassagist();
        }

        if (minutes === minutesToAdrenaline && seconds === 0){
            document.body.style.backgroundColor = 'red';
            minutesToAdrenaline += 2;

            let logAdrenaline = document.createElement('li');
            logAdrenaline.textContent = `Adrenalina (1mg): ${new Date().toLocaleTimeString()}`;
            logList.appendChild(logAdrenaline);

            applyAdrenaline();
        }
    }, 10);

    let logList = document.querySelector('.log-list');
    let logItem = document.createElement('li');
    logItem.textContent = `RCP Iniciado às ${new Date().toLocaleTimeString()}`;
    logList.appendChild(logItem);
}


function stopTimer(){
    clearInterval(interval);
    minutesToAlert = 1;

    let minute = document.querySelector('.minute');
    let second = document.querySelector('.second');
    let millisecond = document.querySelector('.millisecond');

    minute.textContent = '00';
    second.textContent = '00';
    millisecond.textContent = '000';

    let logList = document.querySelector('.log-list');
    let logItem = document.createElement('li');
    logItem.textContent = `RCP Finalizado às ${new Date().toLocaleTimeString()}`;
    logList.appendChild(logItem);
}

function changeMassagist(){
    let alert = document.querySelector('.alert');
    alert.style.display = 'block';
    alert.textContent = 'Trocar massagista!';

    setTimeout(() => {
        alert.style.display = 'none';
    }, 6000);
}

function applyAdrenaline(){
    let alert = document.querySelector('.alert');
    alert.style.display = 'block';
    alert.textContent = 'Aplicar adrenalina!';

    setTimeout(() => {
        alert.style.display = 'none';
    }, 6000);
}