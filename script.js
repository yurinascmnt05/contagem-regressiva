const targetInput = document.getElementById('targetDate');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minsEl = document.getElementById('minutes');
const secsEl = document.getElementById('seconds');

function updateTimer(){
    const targertDate = new Date(targetInput.value).getTime();
    const now = new Date().getTime();
    const distance  = targertDate - now;

    if (distance < 0 || isNaN(distance)) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = days.toString().padStart(2, '0');
    hoursEl.innerText = hours.toString().padStart(2, '0');
    minsEl.innerText = minutes.toString().padStart(2, '0');
    secsEl.innerText = seconds.toString().padStart(2, '0');

    const btnSet = document.getElementById('btnSet');

    // O timer só começa a contar ou muda quando o usuário clica em OK
    btnSet.addEventListener('click', () => {
        updateTimer();
        // Se quiser que o input "limpe" o foco ao clicar no botão:
        targetInput.blur();
    });
}

//Atualiza a cada segundo
setInterval(updateTimer, 1000);
