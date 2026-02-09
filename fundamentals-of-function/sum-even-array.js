function evenNumbersOnly(numbers){
    const evens = [];
    for(const number of numbers){
        if(number % 2 === 0){
            evens.push(number);
        }
    }
    return evens;
}
const allSum = [1, 2, 6, 3, 10, 7];
const evens = evenNumbersOnly(allSum);
console.log(evens);


// sum of even number
function sumOfEvenNumber(numbers){
    let sum = 0;
    for(const number of numbers){
        if(number % 2 === 0){
            sum = sum + number;
        }
    }
    return sum;
}
const num = [1, 2, 3, 4, 5, 8];
const sum = sumOfEvenNumber(num);
console.log(sum);
