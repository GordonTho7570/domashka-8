function averageEven(arr) {
  if (arr.length === 0) {
    console.log ("Не передали числа");
    return;
  }

  let sum = 0;
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    let n = arr[i];
    if (n % 2 === 0) {
      sum = sum + n;
      
      count = count + 1;
    }
  }

  let average = sum / count;
  console.log(average);
}

let numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
averageEven(numbers);