// conditional return 
function findOddEven(Number){
    if (Number % 2 === 0){
        return true;
    }
    else{
        return false;
    }
}
console.log(findOddEven(5));
console.log(findOddEven(8));

// shortcut of conditional return
function isOdd (Number){
    if (Number % 2 === 1){
        return true;
    }
    return false; //ekhane else use korar dorkar nai
}
console.log(isOdd(3));
console.log(isOdd(4));
