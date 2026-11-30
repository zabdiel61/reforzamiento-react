// const myArray: (number | string) = [1, 2, 3, 4, 5];
const myArray: number[] = [];

const myArray2 = [...myArray];

myArray2.push(1);
myArray2.push(2);
// myArray2.push('Hoola mundo');

console.log({myArray, myArray2});