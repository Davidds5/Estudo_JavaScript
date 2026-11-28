function somar(...numeros) {
    return numeros.reduce((total, n) => total + n, 0)
}

console.log(somar(1, 2, 3, 4))