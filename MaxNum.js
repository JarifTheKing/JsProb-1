function findMax(number) {
  let max = number[0];

  for (let i = 1; i < number.length; i++) {
    if (number[i] > max) {
      max = number[i];
    }
  }
  return max;
}

console.log(findMax([5, 1, 9, 3]));
