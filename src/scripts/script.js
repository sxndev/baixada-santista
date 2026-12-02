const sideBar = document.getElementById("cities-list");
const menu = document.getElementsByClassName("header-navigation")[0];
const citiesSection = document.getElementById("cities");
const burguerMenu = document.getElementById("burguer-menu");
const burguerSpan = burguerMenu.querySelector("#burguer-menu span");
const attractionsSection = document.getElementById("attractions");

burguerMenu.addEventListener("click", () => {
  burguerMenu.classList.toggle("active");
  burguerSpan.classList.toggle("active");
  sideBar.classList.toggle("enter");
});

if (citiesSection && sideBar && menu) {
  const toggleColorHeader = new IntersectionObserver(
    (element) => {
      element.forEach((e) => {
        if (e.isIntersecting) {
          sideBar.classList.add("dark-theme");
          menu.classList.add("dark-theme");
        } else if (!e.isIntersecting) {
          sideBar.classList.remove("dark-theme");
          menu.classList.remove("dark-theme");
        }
      });
    },
    { threshold: 0.1 },
  );

  toggleColorHeader.observe(citiesSection);
}

const cards = document.querySelectorAll(".cards");

const enterInScreen = new IntersectionObserver(
  (entries) => {
    entries.forEach((element) => {
      if (element.isIntersecting) {
        element.target.classList.remove("exit");
        element.target.classList.add("enter");
      } else {
        element.target.classList.remove("enter");
        element.target.classList.add("exit");
      }
    });
  },
  {
    threshold: 0.9,
  },
);

cards.forEach((card) => {
  enterInScreen.observe(card);
});

// efeito paralax
const waves = document.querySelector("svg");
const text = document.querySelector(".container-text");
const attractionText = document.getElementById('attraction-text');

function paralaxEffect(...elements) {
  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    elements.forEach((e) => {
      e.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    });
  });
}

paralaxEffect(waves, text );

const prevButton = document.getElementById("prev"); 
const nextButton = document.getElementById("next");
const attractionsList = document.getElementById("attractions-list");
const attractions = document.querySelectorAll("#attractions-list li");


let showAttraction = 0;

nextButton.addEventListener("click", () => {
  showAttraction++;

  if (showAttraction === attractions.length) showAttraction = 0;

  const elementWitdh = getComputedStyle(attractions[showAttraction]).width.replace("px", "");

  attractionsList.style.transform = `translateX(-${elementWitdh * showAttraction}px)`;
});

prevButton.addEventListener("click", () => {
  showAttraction--;

  if (showAttraction < 0) showAttraction = attractions.length - 1;

  const elementWitdh = getComputedStyle(attractions[showAttraction]).width.replace("px", "");

  attractionsList.style.transform = `translateX(-${elementWitdh * showAttraction}px)`;
});


// configurações do mapa interativo

const touristAttractions = [
  // BERTIOGA
  {
    name: "Forte São João",
    city: "Bertioga",
    description: "Uma das fortificações mais antigas do Brasil, construída no século XVI. Preserva parte da história colonial e oferece uma bela vista do Canal de Bertioga.",
    coordinates: [-23.8547, -46.1386]
  },
  {
    name: "Vila de Itatinga",
    city: "Bertioga",
    description: "Vila histórica cercada pela Mata Atlântica, conhecida por suas construções de influência inglesa e pela usina hidrelétrica inaugurada em 1910.",
    coordinates: [-23.7930, -46.1600]
  },
  {
    name: "Praia de Itaguaré",
    city: "Bertioga",
    description: "Praia cercada por vegetação preservada, rios e manguezais. É um destino procurado por quem busca tranquilidade e contato com a natureza.",
    coordinates: [-23.7980, -45.9700]
  },

  // CUBATÃO
  {
    name: "Caminhos do Mar",
    city: "Cubatão",
    description: "Roteiro histórico que atravessa a Serra do Mar e reúne monumentos construídos ao longo da antiga estrada entre o litoral e o planalto paulista.",
    coordinates: [-23.9320, -46.4840]
  },
  {
    name: "Parque Perequê",
    city: "Cubatão",
    description: "Área natural com trilhas, rios e cachoeiras, ideal para quem gosta de ecoturismo e de explorar a Mata Atlântica.",
    coordinates: [-23.8910, -46.4300]
  },
  {
    name: "Largo do Sapo",
    city: "Cubatão",
    description: "Espaço histórico ligado à antiga circulação de mercadorias entre o litoral e o planalto, importante para compreender o passado de Cubatão.",
    coordinates: [-23.8910, -46.4250]
  },

  // GUARUJÁ
  {
    name: "Acqua Mundo",
    city: "Guarujá",
    description: "Um dos maiores aquários da América do Sul, com diversas espécies de animais marinhos e ambientes que reproduzem diferentes ecossistemas.",
    coordinates: [-23.986834, -46.231780]
  },
  {
    name: "Forte dos Andradas",
    city: "Guarujá",
    description: "Construção militar da Segunda Guerra Mundial, cercada pela Mata Atlântica e marcada por galerias escavadas nas rochas.",
    coordinates: [-24.015075, -46.278410]
  },
  {
    name: "Mirante do Morro da Campina",
    city: "Guarujá",
    description: "Também conhecido como Morro do Maluf, oferece uma vista panorâmica das praias de Pitangueiras e Enseada.",
    coordinates: [-23.9920, -46.2500]
  },

  // ITANHAÉM
  {
    name: "Cama de Anchieta",
    city: "Itanhaém",
    description: "Formação rochosa localizada no costão da Praia do Sonho, associada à passagem do padre José de Anchieta pela região.",
    coordinates: [-24.1880, -46.7900]
  },
  {
    name: "Morro do Paranambuco",
    city: "Itanhaém",
    description: "Mirante natural conhecido por suas formações rochosas e pela vista panorâmica do litoral de Itanhaém.",
    coordinates: [-24.1900, -46.7950]
  },
  {
    name: "Convento Nossa Senhora da Conceição",
    city: "Itanhaém",
    description: "Construção histórica localizada no centro da cidade, ligada à origem de Itanhaém e à presença religiosa no período colonial.",
    coordinates: [-24.1830, -46.7880]
  },

  // MONGAGUÁ
  {
    name: "Poço das Antas",
    city: "Mongaguá",
    description: "Parque turístico com cachoeira, piscinas naturais e trilhas em meio à vegetação, ideal para aproveitar a natureza.",
    coordinates: [-24.087495, -46.623952]
  },
  {
    name: "Plataforma de Pesca Amadora",
    city: "Mongaguá",
    description: "Uma das maiores plataformas de pesca em estrutura de concreto do mundo, avançando sobre o mar e sendo um dos cartões-postais da cidade.",
    coordinates: [-24.1050, -46.6210]
  },
  {
    name: "Morro da Padroeira",
    city: "Mongaguá",
    description: "Ponto turístico que reúne uma imagem religiosa e um mirante com vista panorâmica de Mongaguá.",
    coordinates: [-24.0960, -46.6200]
  },

  // PERUÍBE
  {
    name: "Ruínas do Abarebebê",
    city: "Peruíbe",
    description: "Sítio histórico formado por ruínas de uma antiga construção religiosa do século XVI, importante para a história da colonização da região.",
    coordinates: [-24.2950, -46.9800]
  },
  {
    name: "Praia do Guaraú",
    city: "Peruíbe",
    description: "Praia cercada pela Mata Atlântica, próxima ao rio de mesmo nome e conhecida por suas paisagens naturais.",
    coordinates: [-24.3650, -47.0050]
  },
  {
    name: "Aquário Municipal de Peruíbe",
    city: "Peruíbe",
    description: "Espaço dedicado à vida aquática, onde os visitantes podem conhecer diferentes espécies e aprender sobre os ambientes marinhos.",
    coordinates: [-24.3200, -47.0000]
  },

  // PRAIA GRANDE
  {
    name: "Fortaleza de Itaipu",
    city: "Praia Grande",
    description: "Complexo militar construído no início do século XX, cercado pela Mata Atlântica e importante para a história da defesa do litoral paulista.",
    coordinates: [-24.013531, -46.394153]
  },
  {
    name: "Palácio das Artes",
    city: "Praia Grande",
    description: "Complexo cultural que reúne teatro, museu e galerias de arte, recebendo apresentações e exposições ao longo do ano.",
    coordinates: [-24.0080, -46.4120]
  },
  {
    name: "Portinho - Área de Lazer Ézio Dall’Acqua",
    city: "Praia Grande",
    description: "Espaço de lazer às margens do Mar Pequeno, com áreas para piquenique, pesca e atividades ao ar livre.",
    coordinates: [-24.0050, -46.4100]
  },

  // SANTOS
  {
    name: "Museu do Café",
    city: "Santos",
    description: "Instalado na antiga Bolsa Oficial do Café, apresenta a importância da produção cafeeira para a economia e a história do Brasil.",
    coordinates: [-23.932517, -46.330095]
  },
  {
    name: "Museu Pelé",
    city: "Santos",
    description: "Espaço dedicado à trajetória do Rei do Futebol, reunindo fotografias, troféus, camisas e objetos históricos.",
    coordinates: [-23.931226, -46.333015]
  },
  {
    name: "Pinacoteca Benedicto Calixto",
    city: "Santos",
    description: "Museu de arte instalado em um casarão histórico, com obras de diferentes artistas e destaque para o pintor Benedicto Calixto.",
    coordinates: [-23.973261, -46.322207]
  },

  // SÃO VICENTE
  {
    name: "Ilha Porchat",
    city: "São Vicente",
    description: "Um dos principais cartões-postais da cidade, conhecida por seus mirantes e pela vista panorâmica do litoral.",
    coordinates: [-23.979127, -46.368981]
  },
  {
    name: "Ponte Pênsil",
    city: "São Vicente",
    description: "Uma das construções mais tradicionais de São Vicente, inaugurada em 1914 e importante para a história da engenharia brasileira.",
    coordinates: [-23.9730, -46.3850]
  },
  {
    name: "Biquinha de Anchieta",
    city: "São Vicente",
    description: "Fonte histórica associada ao padre José de Anchieta, localizada em uma praça tradicional e bastante conhecida pelos visitantes.",
    coordinates: [-23.9710, -46.3870]
  }
];
const mapElement = document.getElementById("map");

if (mapElement && typeof L !== "undefined") {

  const map = L.map("map", {
    scrollWheelZoom: true
  }).setView([-24.0058, -46.4028], 10);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const markers = [];

  touristAttractions.forEach((attraction) => {
    const marker = L.marker(attraction.coordinates)
      .addTo(map);

    marker.bindPopup(`
      <h3>${attraction.name}</h3>
      <p><strong>${attraction.city} - SP</strong></p>
      <p>${attraction.description}</p>
    `);

    markers.push(marker);
  });

  const markerGroup = L.featureGroup(markers);

  map.fitBounds(markerGroup.getBounds(), {
    padding: [40, 40],
    maxZoom: 12
  });
}