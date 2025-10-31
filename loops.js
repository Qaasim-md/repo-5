const numbers = [1, 2, 3, 4, 5];

for (let a = 0; a < numbers.length; a++) {
    console.log(numbers[a]);
}

let countdown = 5; 
while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

for (const number of numbers) {
    if (number % 2 === 0) {
        console.log(number);
    }
}

let sum = 0;
for (const number of numbers) {
    sum += number;
}
console.log("the sum is:", sum);