function fibonacciSequence(n) {
    let sequence = [0, 1];

    if (n <= 0) {
        return [];
    } else if (n === 1) {
        return [0];
    } else if (n === 2) {
        return sequence;
    } else {
        for (let i = 2; i < n; i++) {
            sequence[i] = sequence[i - 1] + sequence[i - 2];
        }
        return sequence;
    }
}

console.log(fibonacciSequence(15));
