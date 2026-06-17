const normalizarUsuario = (usuario) => {

    let idade = null;

    if (
        typeof usuario.idade === "number" &&
        Number.isInteger(usuario.idade)
    ) {
        idade = usuario.idade;
    }
    else if ( 
        typeof usuario.idade === "string" && !isNaN(Number(usuario.idade))
    ) {
        idade = parseInt(usuario.idade);
    }

    let ativo = false;

    if (usuario.ativo === true || usuario.ativo === "true" || usuario.ativo === 1) {
        ativo = true;
    }

    let saldo = parseFloat(usuario.saldo);

    if (isNaN(saldo)) {
        saldo = 0.00;
    }

    saldo = Number(saldo.toFixed(2));

    return {
        ...usuario,
        idade,
        ativo,
        saldo
    };
};

const processarUsuarios = (usuarios) => {
    usuarios.forEach(usuario => {
        console.log(normalizarUsuario(usuario));
    });
};

const usuarios = [
    {
        nome: "João",
        idade: "25",
        ativo: "true",
        saldo: "150.756"
    },
    {
        nome: "Maria",
        idade: "22 anos",
        ativo: 0,
        saldo: undefined
    },
    {
        nome: "Pedro",
        idade: "NaN",
        ativo: 1,
        saldo: "abc"
    }
];

processarUsuarios(usuarios);