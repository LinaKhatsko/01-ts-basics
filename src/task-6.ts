function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

console.log(getFirstElement([1, 2, 3]));           // Виведе: 1
console.log(getFirstElement(["a", "b", "c"]));     // Виведе: "a"
console.log(getFirstElement([true, false, true])); // Виведе: true
