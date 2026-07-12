document.getElementById("FindBtn").onclick = function() {
    let result = [];
    let a = 0, b = 1;

    while (result.length < 5) {
        let next = a + b;
        a = b;
        b = next;

        if (a % 3 === 0 && a !== 0) {
            result.push(a);
        }
    }

    document.getElementById("Output").textContent = result.join(", ");
}