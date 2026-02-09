function strOddEven (str){
    const size = str.length;
    if (size % 2 === 0){
        console.log("Even size")
        return true;
    }
    else{
        console.log("Odd size")
        return false;
    }
}
console.log(strOddEven("Dhaka"));
console.log(strOddEven("faka"));
