function identity<T>(arg: T): T {
  return arg;
}

const num = identity<number>(15);
const str = identity<string>("Bonjour");
const bool = identity<boolean>(true);
const arr = identity<number[]>([1, 2, 3]);

console.log(num);
console.log(str);
console.log(bool);
console.log(arr);
