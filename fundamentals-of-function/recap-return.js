function add (price1, price2) {
    const total = price1 + price2;
    return total;
}
const allTotal = add(10, 20);
console.log(allTotal);

// return function shortcut
function add2 (price1, price2){
    return price1 + price2;
}
const totalBill = add2(20, 30);
console.log(totalBill);