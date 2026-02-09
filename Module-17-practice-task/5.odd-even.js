function odd_even(odd_even_number){
    if(odd_even_number % 2 === 1){
        return "Odd";
    }
    else{
        return "Even";
    }
}
const oddNum = 5;
console.log(odd_even(oddNum));
const evenNum = 10;
console.log(odd_even(evenNum));