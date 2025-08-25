function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

getFirstElement<number>([1, 2, 3]);            // Виведе: 1
getFirstElement<string>(["a", "b", "c"]);      // Виведе: "a"
getFirstElement<boolean>([true, false, true]); // Виведе: true
