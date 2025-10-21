// Navegação móvel
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Scroll suave
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    element.scrollIntoView({ behavior: 'smooth' });
}

// Adicionar evento aos links de navegação
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Modal para detalhes dos riscos
const modal = document.getElementById('riskModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');

// Dados dos riscos
const riskData = {
    fisica: {
        title: 'Efeitos Físicos da Microgravidade',
        content: `
            <h3>Perda de Massa Óssea e Muscular</h3>
            <p>A microgravidade no espaço causa efeitos dramáticos no corpo humano:</p>
            <ul>
                <li><strong>Perda óssea:</strong> Os astronautas podem perder até 1% da densidade óssea por mês no espaço</li>
                <li><strong>Atrofia muscular:</strong> Especialmente nos músculos das pernas e das costas que normalmente trabalham contra a gravidade</li>
                <li><strong>Redistribuição de fluidos:</strong> Os fluidos corporais se movem para a parte superior do corpo, causando inchaço facial</li>
                <li><strong>Descondicionamento cardiovascular:</strong> O coração não precisa trabalhar tanto contra a gravidade</li>
            </ul>
            <p>Esses efeitos começam imediatamente após a chegada ao espaço e continuam durante toda a missão.</p>
        `
    },
    radiacao: {
        title: 'Radiação Espacial',
        content: `
            <h3>Exposição à Radiação Cósmica</h3>
            <p>Fora da proteção da atmosfera terrestre, os astronautas enfrentam:</p>
            <ul>
                <li><strong>Radiação cósmica galáctica:</strong> Partículas de alta energia vindas do espaço profundo</li>
                <li><strong>Radiação solar:</strong> Especialmente durante tempestades solares</li>
                <li><strong>Cinturões de radiação de Van Allen:</strong> Zonas de partículas carregadas ao redor da Terra</li>
            </ul>
            <p><strong>Riscos à saúde:</strong></p>
            <ul>
                <li>Aumento do risco de câncer</li>
                <li>Danos ao DNA</li>
                <li>Problemas no sistema nervoso central</li>
                <li>Catarata</li>
                <li>Síndrome de radiação aguda (em casos extremos)</li>
            </ul>
        `
    },
    cardiovascular: {
        title: 'Sistema Cardiovascular',
        content: `
            <h3>Alterações Cardiovasculares</h3>
            <p>O sistema cardiovascular sofre mudanças significativas no espaço:</p>
            <ul>
                <li><strong>Descondicionamento:</strong> O coração se torna menos eficiente</li>
                <li><strong>Redistribuição de fluidos:</strong> Sangue e outros fluidos se movem para a parte superior do corpo</li>
                <li><strong>Redução do volume sanguíneo:</strong> O corpo se adapta à nova distribuição de fluidos</li>
                <li><strong>Intolerância ortostática:</strong> Dificuldade em ficar de pé ao retornar à Terra</li>
            </ul>
            <p>Ao retornar à Terra, os astronautas podem experimentar tontura, desmaios e dificuldade em regular a pressão arterial.</p>
        `
    },
    psicologico: {
        title: 'Efeitos Psicológicos',
        content: `
            <h3>Desafios Mentais no Espaço</h3>
            <p>O ambiente espacial apresenta desafios únicos para a saúde mental:</p>
            <ul>
                <li><strong>Isolamento:</strong> Separação da família, amigos e vida normal na Terra</li>
                <li><strong>Confinamento:</strong> Espaços pequenos e limitados por longos períodos</li>
                <li><strong>Estresse:</strong> Responsabilidades da missão e ambiente de alto risco</li>
                <li><strong>Distúrbios do sono:</strong> Ciclos de luz/escuridão alterados (16 nascer/pôr do sol por dia na ISS)</li>
                <li><strong>Monotonia:</strong> Rotinas repetitivas e falta de estímulos ambientais</li>
            </ul>
            <p>Esses fatores podem levar à depressão, ansiedade, irritabilidade e problemas de concentração.</p>
        `
    },
    visao: {
        title: 'Problemas de Visão',
        content: `
            <h3>Síndrome Neuro-Ocular Associada ao Voo Espacial (SANS)</h3>
            <p>Muitos astronautas desenvolvem problemas de visão durante missões longas:</p>
            <ul>
                <li><strong>Inchaço do nervo óptico:</strong> Devido ao aumento da pressão intracraniana</li>
                <li><strong>Achatamento do globo ocular:</strong> Mudanças na forma do olho</li>
                <li><strong>Dobras na coroide:</strong> Alterações na camada vascular do olho</li>
                <li><strong>Manchas de algodão:</strong> Pequenas áreas de infarto na retina</li>
            </ul>
            <p>Esses problemas podem resultar em:</p>
            <ul>
                <li>Visão embaçada</li>
                <li>Dificuldade para focar</li>
                <li>Necessidade de óculos mais fortes</li>
                <li>Problemas que podem persistir após o retorno à Terra</li>
            </ul>
        `
    },
    detritos: {
        title: 'Detritos Espaciais e Micrometeoroides',
        content: `
            <h3>Ameaças do Lixo Espacial</h3>
            <p>O espaço ao redor da Terra está cheio de detritos perigosos:</p>
            <ul>
                <li><strong>Detritos espaciais:</strong> Fragmentos de satélites, foguetes e outras missões</li>
                <li><strong>Micrometeoroides:</strong> Pequenas partículas de poeira cósmica</li>
                <li><strong>Velocidades extremas:</strong> Objetos viajam a mais de 28.000 km/h</li>
            </ul>
            <p><strong>Riscos:</strong></p>
            <ul>
                <li>Perfuração do casco da nave ou estação espacial</li>
                <li>Danos aos sistemas críticos</li>
                <li>Vazamentos de ar</li>
                <li>Necessidade de manobras evasivas</li>
                <li>Evacuação de emergência para naves de escape</li>
            </ul>
            <p>A ISS já teve que realizar várias manobras para evitar colisões com detritos espaciais.</p>
        `
    }
};

function showRiskDetails(riskType) {
    const risk = riskData[riskType];
    if (risk) {
        modalBody.innerHTML = `
            <h2>${risk.title}</h2>
            ${risk.content}
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Fechar modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Animações ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.risk-card, .prevention-item, .problem-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Efeito de parallax suave no hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.floating-astronaut');
    if (parallax) {
        const speed = scrolled * 0.5;
        parallax.style.transform = `translateY(${speed}px)`;
    }
});

// Navbar transparente/opaca baseada no scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    }
});

// Contador animado (se necessário no futuro)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Adicionar efeitos de hover aos cards
document.querySelectorAll('.risk-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

    });
});

// Smooth scroll para todos os links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

