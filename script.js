const featuredProducts = [
    {
        name: "Luminária Cantilever",
        category: "iluminacao",
        categoryLabel: "Impressão 3D · Iluminação",
        description: "Luminária de mesa de design autoral, fabricada sob demanda.",
        priceLabel: "R$ 250,00",
        image: "https://res.cloudinary.com/gantri/image/upload/ar_1:1,c_lfill,h_400,w_400/dpr_2.0/f_auto/v1/dynamic-assets/gantri/products/10047/10047-sm-sunrise/product-photos/10047-sm-sunrise--product-photos-1e5d80b3-215e-42a5-8c5f-9d012545e673_1745537020126",
        source: "https://www.gantri.com/products/10047/cantilever-table-light-by-louis-filosa?sku=10047-sm-sunrise",
        alt: "Luminária Cantilever de mesa em tom amarelo",
        imageLabel: "Luminária"
    },
    {
        name: "Suporte para Celular Gato",
        category: "utilidades",
        categoryLabel: "Impressão 3D · Suporte",
        description: "Suporte decorativo em formato de gato para apoiar o celular.",
        priceLabel: "R$ 60,00",
        image: "assets/suporte-celular-gato.jpg",
        source: null,
        alt: "Suporte preto para celular em formato de gato",
        imageLabel: "Suporte Celular"
    },
    {
        name: "Kit Guarda-escovas",
        category: "utilidades",
        categoryLabel: "Impressão 3D · Organização",
        description: "Suportes compactos para guardar Escovas de Dente.",
        priceLabel: "R$ 40,00",
        image: "assets/porta-escova.jpg",
        source: null,
        alt: "Conjunto colorido de suportes impressos em 3D para escovas",
        imageLabel: "Kit Guada - Escovas"
    },
    {
        name: "Porta-lápis e Itens Escolares Escultural",
        category: "utilidades",
        categoryLabel: "Impressão 3D · Organização",
        description: "Organizador de mesa com divisórias e desenho geométrico.",
        priceLabel: "R$ 65,00",
        image: "assets/porta-lapis.jpg",
        source: null,
        alt: "Porta-lápis branco impresso em 3D com divisórias geométricas",
        imageLabel: "Porta - Lápis"
    },
    {
        name: "GATO Articulado",
        category: "brinquedos",
        categoryLabel: "Impressão 3D · Brinquedo",
        description: "Brinquedo flexível em formato de gato.",
        priceLabel: "R$ 60,00",
        image: "assets/brinquedo-articulado.jpg",
        source: null,
        alt: "Dinossauro azul articulado impresso em 3D",
        imageLabel: "Dinossauro Articulado"
    },
    {
        name: "Vasos Decorativos",
        category: "decoracao",
        categoryLabel: "Impressão 3D · Decoração",
        description: "Vasos com acabamento ondulado para decorar estantes e mesas.",
        priceLabel: "R$ 125,00",
        image: "assets/vasos-decorativos.jpg",
        source: null,
        alt: "Três vasos decorativos impressos em 3D com acabamento ondulado",
        imageLabel: "Vasos Decorativos"
    }
];

const additionalProducts = [
    ["Abajur Geométrico", "iluminacao", "Abajur de formas geométricas para mesa lateral.", "https://cdn.creativefabrica.com/2026/09/01/Decorative-Flower-Bowl-3D-Print-STL-File-3D-Printing-156916075-1-1.jpg", "R$ 85,00"],
    ["Luminária Cogumelo", "iluminacao", "Peça decorativa em formato de cogumelo com espaço para iluminação LED.", "https://cdn.creativefabrica.com/2026/09/01/Cute-Mushroom-3D-Print-STL-File-3D-Printing-156913941-1-1.jpg", "R$ 70,00"],
    ["Luminária de Parede Modular", "iluminacao", "Módulo decorativo com desenho vazado para iluminação indireta.", "https://cdn.creativefabrica.com/2026/08/26/Acorn-House-Lantern-STL-Autumn-Fairy-3D-Printing-156486144-1-1.png", "R$ 95,00"],
    ["Luminária de Fantasma", "iluminacao", "Luminária decorativa com estrutura temática e peças impressas.", "https://cdn.creativefabrica.com/2026/08/26/Halloween-Ghost-Lantern-STL-LED-Tealight-3D-Printing-156485276-1-1.png", "R$ 80,00"],
    ["Luminária de Mesa Ondulada", "iluminacao", "Cúpula ondulada para compor escrivaninhas e mesas de cabeceira.", "https://i.pinimg.com/736x/81/9f/7f/819f7f8d600df9b300a504e21ee1b5a5.jpg", "R$ 75,00"],
    ["Porta-joias de urso", "decoracao", "Porta-joias funcional em formato temático de urso.", "https://i.pinimg.com/736x/2c/5e/a4/2c5ea4b519a7a155c0c208fc75c093e0.jpg", "R$ 90,00"],
    ["Porta Retrato com formato de animais", "decoracao", "Peça personalizável com animal escolhido.", "https://i.pinimg.com/736x/fb/39/b9/fb39b9077d4cffd080b9289f0be99c45.jpg", "R$ 55,00"],
    ["Canecas personalizadas", "utilidades", "Modelo de canecas.", "https://cdn.creativefabrica.com/2026/08/28/Cute-Autumn-Mug-Pack-3D-Print-3D-Printing-156643632-1-1.png", "R$ 45,00"],

    ["esculturas de gatos asiáticos", "brinquedos", "Figura de gato para brincar ou colecionar.", "https://cdn.creativefabrica.com/2026/08/26/Cute-Kawaii-Cat-Figurines-Japanese-3D-Printing-156532478-1-1.png", "R$ 55,00"],
    ["Dragão Articulado", "brinquedos", "Dragão flexível com segmentos móveis e detalhes impressos.", "https://i.pinimg.com/1200x/62/94/e2/6294e20a3446500cae99df763634d1d8.jpg", "R$ 70,00"],
    ["Polvo Articulado", "brinquedos", "Polvo com tentáculos articulados, disponível em várias cores", "https://i.pinimg.com/1200x/8b/d8/a9/8bd8a9ca23dc9e20ed10933734ac77f5.jpg", "R$ 50,00"],
    ["Cobra Personalizada Articulada", "brinquedos", "Brinquedo segmentado de cobra com corpo flexível.", "https://i.pinimg.com/736x/7b/9f/fd/7b9ffd162451ca3df242941c77896259.jpg", "R$ 65,00"],
    ["Tartaruga Articulada", "brinquedos", "Tartaruga articulada com casco e patas detalhados.", "https://i.pinimg.com/736x/88/f3/e9/88f3e93d5595535d3faa4cbded7c72fe.jpg", "R$ 55,00"],
    ["Miçanga para pulseiras", "utilidades", "Peça de artesanato.", "https://cdn.creativefabrica.com/2026/08/03/Giant-Friendship-Beads-Kandi-Alphabet-3d-printings-154699054-1.png", "R$ 25,00"],
    ["Marcador de livros", "utilidades", "Pequeno desafio de coordenação com percurso interno.", "https://cdn.creativefabrica.com/2026/08/28/Magic-Bookmark-Crescent-Moon-3D-Print-3D-Printing-156641185-1-1.png", "R$ 15,00"],
    ["Boneco de Impressão 3D", "brinquedos", "Boneco feito de impressão 3D.", "https://cdn.creativefabrica.com/2026/08/25/Fitness-Warrior-3D-Printing-156391298-1-1.png", "R$ 60,00"],
    ["Kit de Formas para Montar", "brinquedos", "Peças geométricas para montar e criar diferentes combinações.", "https://i.pinimg.com/1200x/ea/80/e9/ea80e91f7a035674204eea4738184180.jpg", "R$ 45,00"],

    ["Porta Joias com fomato de árvore", "utilidades", "Porta joias para colocar colares, brincos, etc.", "https://cdn.creativefabrica.com/2026/08/24/Enchanted-Forest-Root-Organizer-STL-3D-Printing-156317519-1-1.png", "R$ 110,00"],
    ["Mini kit de decoração gótico", "decoracao", "Mini kit para mesas, estantes e prateleiras de tema gótico.", "https://cdn.creativefabrica.com/2026/08/27/Gothic-Jewelry-Organizer-Display-Shelf-3D-Printing-156603920-1-1.png", "R$ 95,00"],
    ["Chaveiros Personalizados", "utilidades", "Chaveiros com nomes personalizados.", "https://i.pinimg.com/736x/e3/a2/d4/e3a2d4f4d5b231f7fc0c6400db316edb.jpg", "R$ 20,00"],
    ["Porta-treco de Bota", "utilidades", "Organizador para mesas e estantes em formato de bota.", "https://cdn.creativefabrica.com/2026/07/25/Cowboy-Boot-Pen-Holder-STL-Western-Des-3d-printings-154153298.png", "R$ 70,00"],
    ["Kit: Mini potes quadrado e torradeira e prateleira com espelho alternativo", "decoracao", "Decorar mesas e estantes estilo alternativo.", "https://cdn.creativefabrica.com/2026/08/24/Gothic-Kawaii-Desk-Organizer-Collection-3D-Printing-156345004-1-1.png", "R$ 85,00"],
    ["Molde de Fantasma", "utilidades", "Molde de Fantasma para pasta americana.", "https://cdn.creativefabrica.com/2026/08/23/Ghost-Cookie-Cutter-Stamp-STL-3D-Printing-156281027-1-1.jpg", "R$ 25,00"],
    ["Kit: Mini telefone, penteadeira e televisão antiga de Estrela", "brinquedos", "Mini brinquedos fofos com decoração de estrela.", "https://cdn.creativefabrica.com/2026/08/24/Kawaii-Retro-Desk-Organizer-Collection-3D-Printing-156344818-1-1.png", "R$ 55,00"],

    ["Vaso Geométrico", "decoracao", "Vaso externo decorativo com padrão geométrico.", "https://cdn.creativefabrica.com/2026/09/01/Decorative-Rainbow-Planter-Bowl-3D-Print-3D-Printing-156916702-1-1.jpg", "R$ 65,00"],
    ["Vaso com Flores Esculpidas", "decoracao", "Vaso decorativo com linhas espiraladas para estantes e mesas.", "https://cdn.creativefabrica.com/2026/09/01/Decorative-Floral-Planter-Pot-3D-Print-3D-Printing-156915780-1-1.jpg", "R$ 80,00"],
    ["Mini vaso de Cacto", "decoracao", "Vaso de cacto para decorar prateleiras e mesas.", "https://cdn.creativefabrica.com/2026/09/01/Cute-Cactus-Planter-3D-Model-STL-File-3D-Printing-156913736-1-1.jpg", "R$ 35,00"],
    ["Escultura Touro de Mesa", "decoracao", "Objeto escultural com formas curvas para decoração.", "https://cdn.creativefabrica.com/2026/08/31/Low-Poly-Bull-Bust-3D-Printing-156829935-1-1.png", "R$ 120,00"],
    ["Marca-página Fundo do Mar", "utilidades", "Marca-página com tema de fundo do mar.", "https://cdn.creativefabrica.com/2026/08/26/3-Beach-Bookmarks-STL-3mp-3D-Print-Files-3D-Printing-156463711-1-1.png", "R$ 15,00"],
    ["Porta-retrato de Coração", "decoracao", "Moldura de mesa de coração com apoio integrado e visual minimalista.", "https://i.pinimg.com/736x/13/90/07/1390070976d52e052454c55f25e420b5.jpg", "R$ 50,00"],
    ["Letras Decorativas", "decoracao", "Letras decorativas para frases ou nome personalizado.", "https://cdn.creativefabrica.com/2026/08/28/Bubble-Letters-STL-Puffy-3D-Alphabet-3D-Printing-156619739-1-1.png", "R$ 40,00"],
    ["Suporte Decorativo para Plantas", "decoracao", "Suporte de mesa para destacar pequenos vasos.", "https://cdn.creativefabrica.com/2026/09/01/Cute-Textured-Planter-3D-Model-STL-File-3D-Printing-156915540-1-1.jpg", "R$ 60,00"],
    ["Decoração de Raposa", "decoracao", "Peça decorativa compacta para estantes e nichos.", "https://cdn.creativefabrica.com/2026/08/27/Cute-Fox-3D-Printing-156567043-1-1.png", "R$ 45,00"]
];

const categoryLabels = {
    iluminacao: "Impressão 3D · Iluminação",
    brinquedos: "Impressão 3D · Brinquedo",
    utilidades: "Impressão 3D · Utilidade",
    decoracao: "Impressão 3D · Decoração"
};

const products = [
    ...featuredProducts,
    ...additionalProducts.map(([name, category, description, image, priceLabel]) => ({
        name,
        category,
        categoryLabel: categoryLabels[category],
        description,
        priceLabel,
        image,
        source: null,
        alt: name,
        imageLabel: "Referência 3D"
    }))
];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const filterButtons = document.querySelectorAll(".filter-chip");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

let activeCategory = "todos";
function renderProducts() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("pt-BR");
    const visibleProducts = products.filter((product) => {
        const matchesCategory = activeCategory === "todos" || product.category === activeCategory;
        const matchesSearch = `${product.name} ${product.description} ${product.categoryLabel}`
            .toLocaleLowerCase("pt-BR")
            .includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = visibleProducts.map((product) => `
        <article class="product-card">
            ${product.image ? `${product.source ? `<a class="product-art" href="${product.source}" target="_blank" rel="noopener noreferrer" aria-label="Ver ${product.name} na loja original">` : '<div class="product-art">'}
                <span class="product-tag">${product.categoryLabel}</span>
                <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async">
                <span class="product-image-label">${product.imageLabel}</span>
            ${product.source ? "</a>" : "</div>"}` : `<div class="product-art product-art-placeholder" aria-label="${product.name}: foto em breve">
                <span class="product-tag">${product.categoryLabel}</span>
                <span class="placeholder-mark" aria-hidden="true">3D</span>
                <span class="product-image-label">${product.imageLabel}</span>
            </div>`}
            <div class="product-info">
                <div class="product-topline">
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">${product.priceLabel}</span>
                </div>
                <p class="product-description">${product.description}</p>
                <p class="product-action">${product.source ? 'Ver na loja original <span aria-hidden="true">↗</span>' : "Entre em contato com desenvolvedores"}</p>
            </div>
        </article>
    `).join("");

    resultsCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "produto encontrado" : "produtos encontrados"}`;
    emptyState.hidden = visibleProducts.length > 0;
}

searchInput.addEventListener("input", renderProducts);

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        filterButtons.forEach((filter) => {
            const isActive = filter === button;
            filter.classList.toggle("is-active", isActive);
            filter.setAttribute("aria-pressed", String(isActive));
        });
        renderProducts();
    });
});

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        siteNav.classList.remove("is-open");
    }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProducts();