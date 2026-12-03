function calculateBoxes(people, slicesPerBox) {
    return Math.ceil(people / slicesPerBox);
}

function calculateLeftover(people, slicesPerBox) {
    const boxes = calculateBoxes(people, slicesPerBox);
    return (boxes * slicesPerBox) - people;
}

function calculatePrice(boxes, pricePerBox) {
    return boxes * pricePerBox;
}

function pizzaWahala(numPeople, pizzaType) {
    const pizzaData = { "sapa size": [4, 2500], "small money": [6, 2900], "big boys": [8, 4000], "odogwu": [12, 5200]};

    const type = pizzaType.toLowerCase().trim();
    const [slicesPerBox, pricePerBox] = pizzaData[type];

    const boxes = calculateBoxes(numPeople, slicesPerBox);
    const leftover = calculateLeftover(numPeople, slicesPerBox);
    const totalPrice = calculatePrice(boxes, pricePerBox);

    console.log(`Number of boxes of pizza to buy = ${boxes} boxes`);
    console.log(`Number left over slices after serving = ${leftover} slices`);
    console.log(`Price = ${totalPrice}`);

    return { boxes, leftover, totalPrice };
}

console.log("--- Test 1: 45 people Odogwu ---");
pizzaWahala(45, "Odogwu");

console.log("--- Test 2: 10 people Sapa size ---");
pizzaWahala(10, "Sapa size"); 

console.log("--- Test 3: 20 people Big boys ---");
pizzaWahala(20, "Big boys");