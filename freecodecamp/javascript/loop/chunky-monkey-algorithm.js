const chunkArrayInGroups = (arr, num) => {
  let i,
    j,
    result = [];
  let space = num;
  for (i = 0; i < arr.length; i++) {
    let oneArry = [];
    for (j = i; j < num; j++) {
      if (arr[j] === undefined) {
        break;
      }
      oneArry.push(arr[j]);
    }
    num = num + space;
    i = i + (space - 1);
    result.push(oneArry);
  }
  return result;
};

console.log(chunkArrayInGroups(["a", "b", "c", "d"], 2));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 3));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 2));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 4));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6], 3));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6, 7, 8], 4));
console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5, 6, 7, 8], 2));
