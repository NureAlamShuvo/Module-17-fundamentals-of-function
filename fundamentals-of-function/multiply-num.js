function doubleOrTriple (number, double){
    if (double === true){     //shortcut just (double) 
        const result = number * 2;
        return result;
    }
    else{
        const result = number * 3;
        return result;
    }
}
console.log(doubleOrTriple(3, true));
console.log(doubleOrTriple(3, false));