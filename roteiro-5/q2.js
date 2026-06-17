const frases = [
    "javaScript é poderoso",
    "callbacks são úteis",
    "arrow functions são mais curtas"
];

const analisarTexto = (array, callback) => {
    return callback(array);
};

const contarPalavras = (array) => {
    return array.reduce(
        (total, frase) => total + frase.split(' ').length,
        0
    );
};

const maiorFrase = (array) => {
    return array.reduce((maior, frase) => {
        return frase.split(' ').length >
               maior.split(' ').length
               ? frase
               : maior;
    });
};

console.log(analisarTexto(frases, contarPalavras));
console.log(analisarTexto(frases, maiorFrase));