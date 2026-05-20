function getMaxSubSum(arr) {

    let maxSum = 0;
    let partialSum = 0;

    for (let i = 0; i < arr.length; i++) {

        partialSum += arr[i];

        if (partialSum < 0) {
            partialSum = 0;
        }

        if (partialSum > maxSum) {
            maxSum = partialSum;
        }
    }

    return maxSum;
}

console.log(getMaxSubSum([1, -2, 3, 4, -9, 6]));
console.log(getMaxSubSum([-1, -2, -3]));
console.log(getMaxSubSum([2, -1, 2, 3, -9]));