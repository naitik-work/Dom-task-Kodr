let otpBtn = document.querySelector("#otpBtn");
let timerElement = document.querySelector("#timer");


otpBtn.addEventListener("click", () => {
    otpBtn.disabled = true;
    otpBtn.innerHTML = `Resend OTP`
    let timer = Number(timerElement.innerHTML)

    const timerInterval = setInterval(() => {
        timer--;
        timerElement.innerHTML = timer;

        if (timer <= 0) {
            clearInterval(timerInterval);
            otpBtn.disabled = false;
            otpBtn.innerHTML = `Send OTP`;
            timerElement.innerHTML = "30";
        }
    }, 1000);
})
