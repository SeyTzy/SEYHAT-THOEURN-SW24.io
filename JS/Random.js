

let intervalId = null;
let isRunning = false;

function generateNumber() {
    const btn = document.getElementById("btn");

    if (!isRunning) {

        intervalId = setInterval(() => {

            for (let i = 1; i <= 5; i++) {
                let randomNum = Math.floor(Math.random() * 100) + 1;
                document.getElementById("n" + i).innerHTML = randomNum;
            }

            let resultNum = Math.floor(Math.random() * 100) + 1;
            document.getElementById("result").innerHTML = resultNum;

        }, 100);

        btn.innerHTML = "Stop";
        isRunning = true;

    } else {

        clearInterval(intervalId);
        btn.innerHTML = "Start";
        isRunning = false;
    }
}