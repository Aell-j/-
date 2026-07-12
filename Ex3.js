const cars = [
    {brand:"Toyota", year:2013, price:1800000},
    {brand:"BMW", year:2019, price:3500000},
    {brand:"Audi", year:2020, price:4200000},
    {brand:"Ford", year:2018, price:600000},
    {brand:"Honda", year:2022, price:560000},
    {brand:"Kia", year:2020, price:1900000},
    {brand:"Hyundai", year:2023, price:1600000},
    {brand:"Mercedes", year:2026, price:3000000},
    {brand:"Nissan", year:2019, price:670000},
    {brand:"Mazda", year:2022, price:540000},
    {brand:"Lexus", year:2021, price:2700000},
    {brand:"Volkswagen", year:2023, price:820000},
    {brand:"Volvo", year:2022, price:1900000},
    {brand:"Skoda", year:2021, price:910000},
    {brand:"Chevrolet", year:2018, price:860000}
];

document.getElementById("filterBtn").addEventListener("click", function () {

    const list = document.getElementById("carlist");
    list.innerHTML = "";

    let sum = 0;

    for (const car of cars) {
        sum += car.price;
    }

    const average = sum / cars.length;

    for (const car of cars) {
        if (car.price > average) {
            const li = document.createElement("li");
            li.textContent = `${car.brand} - ${car.price} руб.`;
            list.appendChild(li);
        }
    }
});