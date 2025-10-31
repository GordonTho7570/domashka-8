const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

const filteredArr = arr.filter((num) => num % 2 === 0);
const allSum = filteredArr.reduce((acc, num) => {
    return acc + num;
}, 0);

console.log(allSum / filteredArr.length);