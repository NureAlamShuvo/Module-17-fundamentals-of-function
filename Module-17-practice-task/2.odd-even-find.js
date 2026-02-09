function oddEvenNumber (number){
    if(number % 2 === 1){
        number = number * 2;
        return number;
    }
    else{
        number = number / 2;
        return number; 
    }
}
const num = oddEvenNumber(9);
console.log(num);

// others way
function findOddEven (num){
    let sum = 0;
    if(num % 2 === 1){
        sum = num * 2;
        return sum;
    }
    else{
        if(num % 2 === 0){
            sum = num / 2;
            return sum;
        }
    }
}
const sum = findOddEven(20);
console.log(sum);
