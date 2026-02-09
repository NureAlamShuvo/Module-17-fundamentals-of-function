// simple way to find avarage result  
function make_avg (a, b, c, d, e){
    let arr = [a, b, c, d, e];
    const total = a + b + c + d + e;
    const avg = total / arr.length;
    return avg;
}
const allNumber = make_avg(1, 2, 3, 4, 5);
console.log(allNumber);

// another way (pro practice)
function make_avg_num (numbers) {
    let total = 0;
    for (let num of numbers){
        total += num;
    }
    return total / numbers.length;
}
const sumNumbers = make_avg_num([1, 2, 3, 4, 5]);
console.log(sumNumbers);