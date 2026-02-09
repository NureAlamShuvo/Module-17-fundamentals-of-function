// function argument
function doubleIt (Number) {
    const doubled = Number * 2;
    console.log(Number, doubled);
}
doubleIt(2);
doubleIt(4);

// caile kono variable er mano bosano jay
const price = 10;
doubleIt(price);

// subtraction function
function difference (age1, age2){
    const diff = age1 - age2;
    console.log(age1, age2, "differnt age is :", diff)
}
const fatherAge = 40;
const myAge = 18;
difference(fatherAge, myAge);