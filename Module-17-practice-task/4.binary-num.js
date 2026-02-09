function count_zero(binary_string){
    let count = 0;
    for(let i = 0; i < binary_string.length; i++){
        if(binary_string[i] === "0"){
            count++
        }
    }
    return count;
}
console.log("Binary 0 is :",count_zero("101000110"));