export const isPrime = (num: number): boolean => {
    if(num < 2) return false;
    if(num === 2) return true;
    if(num%2 === 0) return false;

    //2부터 num-1까지 나누어 떨어지는 수가 있으면 소수 아님
    for (let i=3; i<=num; i++) {
        if(num%i === 0) return false;
    }

    return true;
};

export const findPrimeNumbers = (max: number) => {
    const sieve = Array(max+1).fill(true);
    sieve[0] = sieve[1] = false;

    for(let i=2; i*i<=max; i++) {
        if(sieve[i]) {
            for(let j=i*i; j<=max; j+=i) {
                sieve[j] = false;
            }
        }
    }

    return sieve.map((isPrime, i) => (isPrime ? i : null)).filter(Boolean);
}