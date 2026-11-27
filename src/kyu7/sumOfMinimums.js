function sumOfMinimums(arr) {
    let sum = 0;
    for (let i in arr) {
        sum += Math.min(...arr[i]);
    }

    return sum;
}
