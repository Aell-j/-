document.getElementById("checkBtn").onclick = function() {
    let num = document.getElementById("num").value;

    if (num === "") {
        alert("Введи число пж!");
        return;
    }

    num = Number(num);
    let sum = 0;

    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            sum += i;
        }
    }

    let result = document.getElementById("result");

    if (sum === num && num > 1) {
        result.textContent = num + " — совершенное число";
        alert("Совершенное число!");
    } else {
        result.textContent = num + " — НЕ совершенное число";
        alert("НЕ совершенное число!");
    }
}