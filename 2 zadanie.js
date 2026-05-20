const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numbers = [];

function prompt(text, callback) {
    rl.question(text, callback);
}

function sumInput() {
    prompt("Введіть число: ", function(value) {

        if (value === "" || isNaN(value)) {
            let sum = 0;

            for (let i = 0; i < numbers.length; i++) {
                sum += numbers[i];
            }

            console.log(sum);
            rl.close();
            return;
        }

        numbers.push(+value);
        sumInput();
    });
}

sumInput();