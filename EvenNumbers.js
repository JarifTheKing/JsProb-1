function evenNumbers(num) {
  let evens = [];

  for (let i = 0; i < num.length; i++) {
    if (num[i] % 2 === 0) {
      evens.push(num[i]);
    }
  }
  return evens;
}


console.log(evenNumbers([1, 2, 3, 4, 5, 6])); 
