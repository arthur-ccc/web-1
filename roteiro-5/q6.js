const crypto = require('crypto');

const criptografarMensagem = (texto, chaveSecreta) => {

    const algorithm = 'aes-256-cbc';
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv(
        algorithm,
        Buffer.from(chaveSecreta),
        iv
    );

    let encrypted =
        cipher.update(texto, 'utf8', 'hex');

    encrypted += cipher.final('hex');

    return `${iv.toString('hex')}:${encrypted}`;
};

const processarNumeros = (numeros, callbackFunction) => {

    return numeros
        .filter(numero => numero % 2 === 0)
        .map(numero => callbackFunction(numero));
};

const chave =
    '12345678901234567890123456789012';

const numeros = [1, 2, 3, 4, 5, 6, 7, 8];

const resultado = processarNumeros(
    numeros,
    numero => criptografarMensagem(
        numero.toString(),
        chave
    )
);

console.log(resultado);