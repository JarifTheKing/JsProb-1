function removeDuplicates(num) {
  let unique = [];

  for (let i = 0; i < num.length; i++) {
    if (!unique.includes(num[i])) {
      unique.push(num[i]);
    }
  }
  return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));
