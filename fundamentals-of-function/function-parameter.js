function store(Price){
    // console.log("Price of sigaret :", Price);
    const square = Price * Price;
    console.log("Price of sigaret :", square);
    // console.log("Price of star :", square);
}
store(3);
store(4);


// declare multiple parameter
function evenNumber(num1, num2, num3, num4){
    const total = num1 + num2 + num3 + num4;
    console.log(total);
}
evenNumber(1, 2, 3, 4);