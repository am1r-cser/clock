const secondArrow = document.querySelector('.s')
const minuteArrow = document.querySelector('.m')
const hourArrow   = document.querySelector('.h')
const hoursBox    = document.querySelector('.hours')
const minutesBox  = document.querySelector('.minutes')
const secNumber = document.querySelector('.stopwatch__seconds')
const minNumber = document.querySelector('.stopwatch__minutes')
const hourNumber = document.querySelector('.stopwatch__hours')
const stopStart = document.querySelector('.stopwatch__btn')


// new Date() - отдает объект с информацией о дате и времени
function startSecundomer() {
    let time = new Date()
    let hours = time.getHours() 
    let minutes = time.getMinutes()
    let seconds = time.getSeconds()
    
    hourArrow.style = `transform: rotate(${hours * 30}deg)`
    minuteArrow.style = `transform: rotate(${minutes * 6}deg)`
    secondArrow.style = `transform: rotate(${seconds * 6}deg)`
    
    hoursBox.textContent = hours < 10 ? '0' + hours: hours
    minutesBox.textContent = minutes < 10 ? '0' + minutes : minutes
    
    setTimeout(() => startSecundomer(), 1000)
     
}
startSecundomer()



// Рекурсия это когда функция вызывает саму себя
// setTimeout() - функция которая выполняет код с указанной задержкой

// let i = 0

// function rek() {
//     if(i < 10) {
//         console.log(i);
//         i++
//         setTimeout(() => rek(), 1000)
//     }
// }
// rek()


let tabs = document.querySelectorAll('.tabsItem')
let content = document.querySelectorAll('.tabsContentItem')



tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => {
        removeActive()
        tab.classList.add('active')
        content[i].classList.add('active')
    })
})

function removeActive() {
    tabs.forEach((tab,i) => {
        tab.classList.remove('active')
        content[i].classList.remove('active')
    })
}




function start() {
    let sec = 0;
    let min = 0;
    let hour = 0;

    stopStart.addEventListener('click', () => {
        stopStart.textContent = 'stop'
        function tick() {
            sec++;
            if (sec === 60) {
                sec = 0;
                min++;
                if (min === 60) {
                    min = 0;
                    hour++;
                }
            }

            secNumber.textContent = sec < 10 ? '0' + sec : sec;
            minNumber.textContent = min < 10 ? '0' + min : min;
            hourNumber.textContent = hour < 10 ? '0' + hour : hour;

            setTimeout(tick, 1000); 
        }

        tick(); 
    });
}

start();

