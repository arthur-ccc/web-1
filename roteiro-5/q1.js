const https = require('https');

const dono = {
    proprietario: "Silvio Santos",
    endereco: {
        cep: 'hacked, pay to recover',
        logradouro: 'hacked, pay to recover',
        complemento: 'hacked, pay to recover',
        bairro: 'hacked, pay to recover',
        localidade: 'hacked, pay to recover',
        uf: '',
        geo: {
            lat: "-23.61919020307765",
            lng: "-46.70793551534256"
        }
    }
};

const getEndereco = cep => {
    const url = `https://viacep.com.br/ws/${cep}/json`;

    return new Promise((resolve, reject) => {
        https.get(url, res => {
            let dados = '';

            res.on('data', chunk => {
                dados += chunk;
            });

            res.on('end', () => {
                resolve(JSON.parse(dados));
            });

        }).on('error', reject);
    });
};

getEndereco('05650000')
    .then(endereco => {

        dono.endereco = {
            ...dono.endereco,
            cep: endereco.cep,
            logradouro: endereco.logradouro,
            complemento: endereco.complemento,
            bairro: endereco.bairro,
            localidade: endereco.localidade,
            uf: endereco.uf
        };

        const {
            proprietario,
            endereco: {
                cep,
                bairro,
                localidade,
                geo: { lat, lng }
            }
        } = dono;

        const resultado =
            `${proprietario} - ${cep} - ${bairro}, ${localidade} (${lat}, ${lng})`;

        console.log(resultado);
    })
    .catch(console.error);