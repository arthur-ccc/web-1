const somarCallback = (inicio, callback) => {
    let soma = 0;

    for (let i = 0; i < 5; i++) {
        soma += callback(inicio, i);
    }

    return soma;
};

const somaCincoPares = (x) => {

    const primeiroPar = x % 2 === 0
        ? x
        : x + 1;

    return somarCallback(
        primeiroPar,
        (inicio, indice) => inicio + indice * 2
    );
};

console.log(somaCincoPares(3));