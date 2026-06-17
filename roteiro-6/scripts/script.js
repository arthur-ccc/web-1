const map = L.map("map").setView([-15.7942, -47.8822], 4);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors"
}).addTo(map);

let marcador;

const carrinho = [];

const UFCG = {
    lat: -7.2103,
    lon: -35.9177
};

const adicionarCarrinho = livro => {
    carrinho.push(livro);

    atualizarCarrinho();

    alert(`Livro "${livro}" adicionado ao carrinho!`);
};

const atualizarCarrinho = () => {

    const contador = document.getElementById("carrinho-contador");
    const lista = document.getElementById("itens-carrinho");

    contador.textContent = carrinho.length;

    lista.innerHTML = "";

    carrinho.forEach(livro => {

        const item = document.createElement("li");

        item.textContent = livro;

        lista.appendChild(item);
    });
};

const toggleCarrinho = () => {
    document
        .getElementById("carrinho")
        .classList.toggle("aberto");
};

const esvaziarCarrinho = () => {

    carrinho.length = 0;

    atualizarCarrinho();
};

const calcularDistancia = (lat1, lon1, lat2, lon2) => {

    const raioTerra = 6371;

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(
        Math.sqrt(a),
        Math.sqrt(1 - a)
    );

    return raioTerra * c;
};

const localizarEndereco = async () => {

    const cep = document
        .getElementById("cep")
        .value
        .trim();

    const endereco = document
        .getElementById("endereco")
        .value
        .trim();

    if (!cep || !endereco) {
        alert(
            "Por favor, preencha o CEP e o endereço completo."
        );
        return;
    }

    try {

        const query = encodeURIComponent(
            `${endereco}, ${cep}, Brasil`
        );

        const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
        );

        const data = await response.json();

        if (!data.length) {
            alert("Endereço não encontrado.");
            return;
        }

        const { lat, lon } = data[0];

        map.setView([lat, lon], 16);

        if (marcador) {
            map.removeLayer(marcador);
        }

        marcador = L.marker([lat, lon])
            .addTo(map)
            .bindPopup("Endereço de entrega")
            .openPopup();

        const distancia = calcularDistancia(
            UFCG.lat,
            UFCG.lon,
            Number(lat),
            Number(lon)
        );

        const valorEntrega = distancia * 1.2;

        document.getElementById(
            "distancia-km"
        ).textContent = distancia.toFixed(2);

        document.getElementById(
            "valor-entrega"
        ).textContent = valorEntrega.toFixed(2);

    } catch (error) {

        console.error(error);

        alert(
            "Erro ao buscar localização. Tente novamente mais tarde."
        );
    }
};