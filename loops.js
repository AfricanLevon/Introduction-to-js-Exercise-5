let numbers = [1,2,3,4,5]
let i = 5
const numb = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
let totalSum = 0;

for (number of numbers){
    console.log(number)
}

while (i >0) {
    console.log("Count "+i)
    i--;   
}

for ( let num of numb) {
    if (num % 2 === 0) {
    evenNumbers.push(num);
    }
}
console.log("Even Numbers " + evenNumbers);


for (let i = 0; i < numbers.length; i++) {
  totalSum += numbers[i];
}
console.log("Total: " + totalSum);