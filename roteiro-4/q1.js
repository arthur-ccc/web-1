const gerarRelatorio = (vendas) => {

    const formatarMoeda = valor =>
        new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valor);

    let totalGeral = 0;
    const comissoes = {};

    let relatorio = `Relatório de Vendas:\n\n`;

    vendas.forEach(venda => {

        const totalVenda =
            venda.quantidade * venda.precoUnitario;

        totalGeral += totalVenda;

        const comissao = totalVenda * 0.05;

        if (!comissoes[venda.vendedor]) {
            comissoes[venda.vendedor] = 0;
        }

        comissoes[venda.vendedor] += comissao;

        relatorio +=
`- Produto: ${venda.produto}
  Quantidade: ${venda.quantidade}
  Preço Unitário: ${formatarMoeda(venda.precoUnitario)}
  Total: ${formatarMoeda(totalVenda)}
  Vendedor: ${venda.vendedor}

`;
    });

    relatorio += `Total Geral: ${formatarMoeda(totalGeral)}\n\n`;

    relatorio += `Total de comissão (5%):\n`;

    for (const vendedor in comissoes) {
        relatorio += `${vendedor}: ${formatarMoeda(comissoes[vendedor])}\n`;
    }

    return relatorio;
};

const vendas = [
    {
        produto: "Notebook",
        quantidade: 3,
        precoUnitario: 4500,
        vendedor: "Sara"
    },
    {
        produto: "Smartphone",
        quantidade: 5,
        precoUnitario: 2300,
        vendedor: "Matheus"
    }
];

console.log(gerarRelatorio(vendas));