function findMaxValue(num1, num2, num3) {
    var tempMax;
    if (num1 >= num2 && num1 >= num3) {
        tempMax = num1;
    } else if (num2 >= num1 && num2 >= num3) {
        tempMax = num2;
    } else {
        tempMax = num3;
    }
    return tempMax;
}

console.log(findMaxValue(5, 12, 9));