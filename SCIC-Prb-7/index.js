function findEvenNumbers() {
    const arr = [1, 2, 3, 4, 5, 6]
  const res =  arr.filter(num => num % 2 === 0);
  console.log(res);
}

findEvenNumbers()
