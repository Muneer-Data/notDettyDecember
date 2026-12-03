function logistics(successfulDelivery) {
    const basePay = 5000;
    let amountPerParcel;

    if (successfulDelivery < 50) {
        amountPerParcel = 160;
    } else if (successfulDelivery < 60) {
        amountPerParcel = 200;
    } else if (successfulDelivery < 70) {
        amountPerParcel = 250;
    } else {
        amountPerParcel = 500;
    }

    return successfulDelivery * amountPerParcel + basePay;
}

console.log(riderWage(80)); 
console.log(riderWage(25)); 
console.log(riderWage(55)); 
console.log(riderWage(65)); 
console.log(riderWage(49));
console.log(riderWage(50));
console.log(riderWage(70));