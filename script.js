// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initScrollAnimations();
    initTypingAnimation();
    initMobileMenu();
    initFormHandling();
    initSmoothScrolling();
    initHeaderScroll();
    initProfileSystem();
    initDemandSystem();
    initChatSystem();
    initReviewSystem();
    initAuthSystem();
    initModalSystem();
});

// Animações de scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Adiciona um delay para elementos sequenciais
                const siblings = Array.from(entry.target.parentNode.children);
                const index = siblings.indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 0.1}s`;
            }
        });
    }, observerOptions);

    // Observa todos os elementos com animação
    const animatedElements = document.querySelectorAll('.fade-in');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Animação de digitação no subtítulo
function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-animation');
    if (!typingElement) return;

    const text = typingElement.textContent;
    typingElement.textContent = '';
    typingElement.style.borderRight = '3px solid #fff';
    
    let index = 0;
    const typeSpeed = 50;

    function typeWriter() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, typeSpeed);
        } else {
            // Remove o cursor após terminar
            setTimeout(() => {
                typingElement.style.borderRight = 'none';
            }, 1000);
        }
    }

    // Inicia a animação após um delay
    setTimeout(typeWriter, 1000);
}

// Menu mobile
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    let isMenuOpen = false;

    if (!mobileToggle || !nav) return;

    mobileToggle.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        
        if (isMenuOpen) {
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            nav.style.padding = '1rem';
            nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
            
            // Anima as barras do menu
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            nav.style.display = 'none';
            
            // Volta as barras ao normal
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Fecha o menu ao clicar em um link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                nav.style.display = 'none';
                isMenuOpen = false;
                
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
}

// Scroll suave para seções
function initSmoothScrolling() {
    // Adiciona evento de clique para todos os links do menu
    const navLinks = document.querySelectorAll('.nav-list a, .footer-section a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Função para scroll suave para seções específicas
function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetSection.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Efeito no header durante o scroll
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Adiciona sombra quando há scroll
        if (scrollTop > 10) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
            header.style.backdrop = 'blur(10px)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Manipulação do formulário
function initFormHandling() {
    const form = document.getElementById('signupForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Coleta os dados do formulário
        const formData = new FormData(form);
        const userData = {
            nome: formData.get('nome'),
            email: formData.get('email'),
            senha: formData.get('senha'),
            tipo: formData.get('tipo')
        };
        
        // Validação básica
        if (!userData.nome || !userData.email || !userData.senha || !userData.tipo) {
            showNotification('Por favor, preencha todos os campos.', 'error');
            return;
        }
        
        if (!isValidEmail(userData.email)) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }
        
        if (userData.senha.length < 6) {
            showNotification('A senha deve ter pelo menos 6 caracteres.', 'error');
            return;
        }
        
        // Simula o cadastro
        handleSignup(userData);
    });
}

// Validação de e-mail
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simula o processo de cadastro
function handleSignup(userData) {
    const submitButton = document.querySelector('.form-submit');
    const originalText = submitButton.textContent;
    
    // Mostra loading
    submitButton.textContent = 'Processando...';
    submitButton.disabled = true;
    
    // Simula uma requisição (substitua por integração real)
    setTimeout(() => {
        // Simula sucesso
        showNotification(`Bem-vindo(a), ${userData.nome}! Sua conta foi criada com sucesso.`, 'success');
        
        // Salva dados no localStorage para demonstração
        localStorage.setItem('conecta_user', JSON.stringify({
            nome: userData.nome,
            email: userData.email,
            tipo: userData.tipo,
            cadastroEm: new Date().toISOString()
        }));
        
        // Limpa o formulário
        document.getElementById('signupForm').reset();
        
        // Restaura o botão
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Simula redirecionamento para dashboard
        setTimeout(() => {
            showNotification('Redirecionando para seu dashboard...', 'info');
        }, 2000);
        
    }, 2000);
}

// Sistema de notificações
function showNotification(message, type = 'info') {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Cria nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '9999',
        maxWidth: '300px',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
    });
    
    // Cores por tipo
    const colors = {
        success: 'linear-gradient(45deg, #51cf66, #40c057)',
        error: 'linear-gradient(45deg, #ff6b6b, #fa5252)', 
        info: 'linear-gradient(45deg, #339af0, #228be6)',
        warning: 'linear-gradient(45deg, #ffd43b, #fab005)'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    // Adiciona ao DOM
    document.body.appendChild(notification);
    
    // Anima entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Efeitos de hover aprimorados
document.addEventListener('DOMContentLoaded', () => {
    // Efeito de paralaxe no hero
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Efeito de hover nos cards
    const cards = document.querySelectorAll('.problem-card, .feature-card, .story-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Contador animado para estatísticas
    animateCounters();
});

// Animação de contadores
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.7
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCounter(entry.target);
                entry.target.dataset.animated = 'true';
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const text = element.textContent;
    const hasSymbol = /[^\d]/.test(text);
    const number = parseInt(text.replace(/[^\d]/g, ''));
    
    if (isNaN(number)) return;
    
    const increment = number / 30;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
            current = number;
            clearInterval(timer);
        }
        
        let displayValue = Math.floor(current).toString();
        if (hasSymbol) {
            // Preserva símbolos e formatação
            if (text.includes('R$')) {
                displayValue = `R$ ${displayValue}`;
            } else if (text.includes('⭐')) {
                displayValue = `${(current/10).toFixed(1)}⭐`;
            }
        }
        
        element.textContent = displayValue;
    }, 50);
}

// Easter egg - Konami Code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        triggerEasterEgg();
        konamiCode = [];
    }
});

function triggerEasterEgg() {
    showNotification('🎉 Código secreto ativado! Você descobriu nosso easter egg!', 'success');
    
    // Adiciona efeito visual especial
    document.body.style.animation = 'rainbow 2s linear';
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);
}

// Adiciona CSS para o easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        25% { filter: hue-rotate(90deg); }
        50% { filter: hue-rotate(180deg); }
        75% { filter: hue-rotate(270deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Funcionalidade de busca (para futura implementação)
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        // Implementar busca quando houver dados dinâmicos
        console.log('Buscando por:', query);
    });
}

// Modo escuro (para futura implementação)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Carrega preferência de tema
function loadThemePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

// Utilitários para futura expansão
const Utils = {
    // Formatar moeda
    formatCurrency: (value) => {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(value);
    },
    
    // Formatar data
    formatDate: (date) => {
        return new Intl.DateTimeFormat('pt-BR').format(new Date(date));
    },
    
    // Debounce para performance
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // API helper para futura integração
    api: {
        async request(endpoint, options = {}) {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            };
            
            try {
                const response = await fetch(endpoint, config);
                return await response.json();
            } catch (error) {
                console.error('API Error:', error);
                throw error;
            }
        }
    }
};

// =====================================
// NOVAS FUNCIONALIDADES - SISTEMA COMPLETO
// =====================================

// Sistema de Perfis
function initProfileSystem() {
    // Inicialização do sistema de perfis já está nos botões HTML
}

function switchProfileTab(tabName) {
    // Remove active de todos os botões
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Adiciona active ao botão clicado
    event.target.classList.add('active');
    
    // Esconde todos os conteúdos
    document.querySelectorAll('.profile-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Mostra o conteúdo selecionado
    document.getElementById(tabName + '-content').style.display = 'block';
}

// Sistema de Demandas
function initDemandSystem() {
    const demandForm = document.getElementById('demandForm');
    if (demandForm) {
        demandForm.addEventListener('submit', handleDemandSubmission);
    }
    
    // Listener para mudanças no formulário para atualizar sugestões
    const categorySelect = document.getElementById('demand-category');
    if (categorySelect) {
        categorySelect.addEventListener('change', updateProviderSuggestions);
    }
    
    // Botões "Ver Propostas"
    document.querySelectorAll('.btn-view-proposals').forEach(btn => {
        btn.addEventListener('click', () => showModal('proposalsModal'));
    });
}

function handleDemandSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const demandData = {
        title: formData.get('title'),
        category: formData.get('category'),
        description: formData.get('description'),
        deadline: formData.get('deadline'),
        budget: formData.get('budget'),
        photos: uploadedPhotos.slice() // Cópia do array de fotos
    };
    
    // Simulação de publicação
    publishDemand(demandData);
    
    // Reset form
    e.target.reset();
    clearPhotoPreview();
    
    showNotification('Demanda publicada com sucesso! Você receberá propostas em breve.', 'success');
}

function publishDemand(demandData) {
    // Simula salvamento local
    const demands = JSON.parse(localStorage.getItem('conecta_demands') || '[]');
    demandData.id = Date.now();
    demandData.proposals = Math.floor(Math.random() * 5) + 1; // 1-5 propostas simuladas
    demandData.publishedAt = new Date().toISOString();
    
    demands.unshift(demandData);
    localStorage.setItem('conecta_demands', JSON.stringify(demands));
    
    // Atualiza sugestões de prestadores
    updateProviderSuggestions();
}

function updateProviderSuggestions() {
    const category = document.getElementById('demand-category').value;
    const suggestionsContainer = document.getElementById('suggested-providers');
    
    if (!category) {
        suggestionsContainer.innerHTML = '<p class="no-suggestions">Preencha o formulário para ver sugestões de prestadores</p>';
        return;
    }
    
    // Dados simulados de prestadores por categoria
    const providersByCategory = {
        'eletrica': [
            { name: 'Carlos Silva', rating: 4.8, reviews: 42, avatar: 1 },
            { name: 'Pedro Costa', rating: 4.5, reviews: 28, avatar: 101 }
        ],
        'hidraulica': [
            { name: 'João Oliveira', rating: 4.6, reviews: 35, avatar: 3 },
            { name: 'Roberto Lima', rating: 4.7, reviews: 51, avatar: 102 }
        ],
        'limpeza': [
            { name: 'Ana Santos', rating: 4.9, reviews: 68, avatar: 2 },
            { name: 'Maria Silva', rating: 4.8, reviews: 45, avatar: 103 }
        ],
        'jardinagem': [
            { name: 'Lucas Verde', rating: 4.6, reviews: 33, avatar: 104 },
            { name: 'Ana Costa', rating: 4.7, reviews: 29, avatar: 105 }
        ]
    };
    
    const providers = providersByCategory[category] || [];
    
    if (providers.length === 0) {
        suggestionsContainer.innerHTML = '<p class="no-suggestions">Nenhum prestador encontrado para esta categoria</p>';
        return;
    }
    
    suggestionsContainer.innerHTML = providers.map(provider => `
        <div class="suggestion-card">
            <img src="https://picsum.photos/50/50?random=${provider.avatar}" alt="${provider.name}" class="suggestion-avatar">
            <div class="suggestion-info">
                <h4>${provider.name}</h4>
                <div class="suggestion-rating">★★★★★ ${provider.rating} (${provider.reviews} avaliações)</div>
            </div>
        </div>
    `).join('');
}

// Sistema de Upload de Fotos (Simulado)
let uploadedPhotos = [];

function triggerPhotoUpload() {
    document.getElementById('demand-photos').click();
}

function initPhotoUpload() {
    const photoInput = document.getElementById('demand-photos');
    if (photoInput) {
        photoInput.addEventListener('change', handlePhotoSelection);
    }
}

function handlePhotoSelection(e) {
    const files = Array.from(e.target.files);
    const maxFiles = 4;
    
    if (uploadedPhotos.length + files.length > maxFiles) {
        showNotification(`Máximo de ${maxFiles} fotos permitidas`, 'warning');
        return;
    }
    
    files.forEach(file => {
        if (uploadedPhotos.length < maxFiles) {
            // Simula upload com placeholder
            const photoData = {
                id: Date.now() + Math.random(),
                name: file.name,
                url: `https://picsum.photos/80/80?random=${Date.now() + Math.random()}`
            };
            
            uploadedPhotos.push(photoData);
        }
    });
    
    updatePhotoPreview();
}

function updatePhotoPreview() {
    const previewContainer = document.getElementById('photo-previews');
    if (!previewContainer) return;
    
    previewContainer.innerHTML = uploadedPhotos.map(photo => `
        <div class="photo-preview">
            <img src="${photo.url}" alt="${photo.name}">
            <button class="remove-photo" onclick="removePhoto('${photo.id}')">&times;</button>
        </div>
    `).join('');
}

function removePhoto(photoId) {
    uploadedPhotos = uploadedPhotos.filter(photo => photo.id !== photoId);
    updatePhotoPreview();
}

function clearPhotoPreview() {
    uploadedPhotos = [];
    updatePhotoPreview();
}

// Sistema de Chat
let currentChat = null;
let chatMessages = {};

function initChatSystem() {
    // Carrega mensagens salvas
    chatMessages = JSON.parse(localStorage.getItem('conecta_chat_messages') || '{}');
    
    initPhotoUpload();
}

function openChat(userId) {
    currentChat = userId;
    
    // Dados simulados dos usuários
    const userData = {
        'carlos-silva': { name: 'Carlos Silva', avatar: 'https://picsum.photos/50/50?random=1', status: 'Online' },
        'ana-santos': { name: 'Ana Santos', avatar: 'https://picsum.photos/50/50?random=2', status: 'Online' },
        'joao-oliveira': { name: 'João Oliveira', avatar: 'https://picsum.photos/50/50?random=3', status: 'Offline' },
        'pedro-costa': { name: 'Pedro Costa', avatar: 'https://picsum.photos/50/50?random=101', status: 'Online' }
    };
    
    const user = userData[userId] || { name: 'Usuário', avatar: 'https://picsum.photos/50/50?random=50', status: 'Online' };
    
    // Atualiza informações do chat
    document.getElementById('chat-name').textContent = user.name;
    document.getElementById('chat-avatar').src = user.avatar;
    document.getElementById('chat-status').textContent = user.status;
    document.getElementById('chat-status').style.color = user.status === 'Online' ? '#51cf66' : '#999';
    
    // Carrega mensagens
    loadChatMessages(userId);
    
    showModal('chatModal');
}

function loadChatMessages(userId) {
    const messages = chatMessages[userId] || [];
    const chatContainer = document.getElementById('chatMessages');
    
    if (messages.length === 0) {
        chatContainer.innerHTML = `
            <div class="message received">
                <div>Olá! Como posso ajudá-lo?</div>
                <div class="message-time">Agora</div>
            </div>
        `;
    } else {
        chatContainer.innerHTML = messages.map(msg => `
            <div class="message ${msg.type}">
                <div>${msg.text}</div>
                <div class="message-time">${new Date(msg.timestamp).toLocaleTimeString()}</div>
            </div>
        `).join('');
    }
    
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const messageText = input.value.trim();
    
    if (!messageText || !currentChat) return;
    
    // Adiciona mensagem enviada
    addMessage(currentChat, messageText, 'sent');
    
    // Simula resposta automática após delay
    setTimeout(() => {
        const responses = [
            'Entendi! Posso ajudá-lo com isso.',
            'Perfeito! Quando seria mais conveniente para você?',
            'Claro! Vou verificar a disponibilidade.',
            'Sem problema! Tenho experiência nessa área.',
            'Ótimo! Vamos combinar os detalhes.'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(currentChat, randomResponse, 'received');
    }, 1000 + Math.random() * 2000);
    
    input.value = '';
}

function addMessage(userId, text, type) {
    if (!chatMessages[userId]) {
        chatMessages[userId] = [];
    }
    
    const message = {
        text,
        type,
        timestamp: Date.now()
    };
    
    chatMessages[userId].push(message);
    localStorage.setItem('conecta_chat_messages', JSON.stringify(chatMessages));
    
    if (userId === currentChat) {
        loadChatMessages(userId);
    }
}

function handleChatKeyPress(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}

// Sistema de Avaliações
let currentReview = null;

function initReviewSystem() {
    // Inicializa sistema de estrelas
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('star')) {
            const rating = parseInt(e.target.dataset.rating);
            setStarRating(rating);
        }
    });
    
    // Form de avaliação
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', handleReviewSubmission);
    }
}

function openReview(providerId) {
    currentReview = providerId;
    
    // Dados simulados dos prestadores
    const providerData = {
        'carlos-silva': { name: 'Carlos Silva', service: 'Eletricista', avatar: 'https://picsum.photos/60/60?random=1' },
        'ana-santos': { name: 'Ana Santos', service: 'Diarista', avatar: 'https://picsum.photos/60/60?random=2' },
        'joao-oliveira': { name: 'João Oliveira', service: 'Encanador', avatar: 'https://picsum.photos/60/60?random=3' }
    };
    
    const provider = providerData[providerId] || { name: 'Prestador', service: 'Serviço', avatar: 'https://picsum.photos/60/60?random=50' };
    
    document.getElementById('review-provider-name').textContent = provider.name;
    document.getElementById('review-service-type').textContent = provider.service;
    document.getElementById('review-avatar').src = provider.avatar;
    
    // Reset form
    setStarRating(0);
    document.getElementById('review-comment').value = '';
    document.querySelectorAll('.tag').forEach(tag => tag.classList.remove('active'));
    
    showModal('reviewModal');
}

function setStarRating(rating) {
    document.querySelectorAll('.star').forEach((star, index) => {
        if (index < rating) {
            star.textContent = '★';
            star.classList.add('active');
        } else {
            star.textContent = '☆';
            star.classList.remove('active');
        }
    });
}

function toggleTag(tagElement) {
    tagElement.classList.toggle('active');
}

function handleReviewSubmission(e) {
    e.preventDefault();
    
    const rating = document.querySelectorAll('.star.active').length;
    const comment = document.getElementById('review-comment').value;
    const tags = Array.from(document.querySelectorAll('.tag.active')).map(tag => tag.textContent);
    
    if (rating === 0) {
        showNotification('Por favor, selecione uma avaliação de 1 a 5 estrelas', 'warning');
        return;
    }
    
    const reviewData = {
        providerId: currentReview,
        rating,
        comment,
        tags,
        timestamp: Date.now()
    };
    
    saveReview(reviewData);
    closeModal('reviewModal');
    showNotification('Avaliação enviada com sucesso!', 'success');
}

function saveReview(reviewData) {
    const reviews = JSON.parse(localStorage.getItem('conecta_reviews') || '[]');
    reviews.push(reviewData);
    localStorage.setItem('conecta_reviews', JSON.stringify(reviews));
}

// Sistema de Autenticação
function initAuthSystem() {
    // Listeners para forms de auth
    const loginForm = document.querySelector('#login-form form');
    const registerForm = document.querySelector('#register-form form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

function showAuthModal() {
    showModal('authModal');
}

function switchAuthTab(tabName) {
    // Remove active de todos os botões
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Adiciona active ao botão clicado
    event.target.classList.add('active');
    
    // Esconde todos os forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.style.display = 'none';
    });
    
    // Mostra o form selecionado
    document.getElementById(tabName + '-form').style.display = 'block';
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simulação de login
    if (email && password) {
        const userData = {
            email,
            name: email.split('@')[0],
            type: 'cliente',
            loginAt: Date.now()
        };
        
        localStorage.setItem('conecta_current_user', JSON.stringify(userData));
        closeModal('authModal');
        showNotification(`Bem-vindo(a), ${userData.name}!`, 'success');
        
        // Atualiza interface
        updateUserInterface(userData);
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const type = document.getElementById('reg-type').value;
    
    if (name && email && password && type) {
        const userData = {
            name,
            email,
            type,
            registeredAt: Date.now()
        };
        
        localStorage.setItem('conecta_current_user', JSON.stringify(userData));
        closeModal('authModal');
        showNotification(`Cadastro realizado com sucesso! Bem-vindo(a), ${name}!`, 'success');
        
        // Atualiza interface
        updateUserInterface(userData);
    }
}

function updateUserInterface(userData) {
    // Atualiza botão do header
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.textContent = `Olá, ${userData.name}`;
        ctaBtn.onclick = null; // Remove o evento de clique
        ctaBtn.style.cursor = 'default';
    }
}

// Sistema de Modais
function initModalSystem() {
    // Fecha modal ao clicar fora
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Fecha modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal[style*="display: flex"], .modal[style*="display: block"]');
            if (openModal) {
                closeModal(openModal.id);
            }
        }
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Funções auxiliares para solicitação de serviços
function requestService(providerId) {
    showNotification('Redirecionando para formulário de solicitação...', 'info');
    scrollToSection('demandas');
    closeModal('chatModal');
}

// Carrega dados do usuário se estiver logado
function loadUserSession() {
    const userData = JSON.parse(localStorage.getItem('conecta_current_user') || 'null');
    if (userData) {
        updateUserInterface(userData);
    }
}

// Inicializa sessão do usuário
document.addEventListener('DOMContentLoaded', function() {
    loadUserSession();
});

// Exporta funções para uso global
window.ConectaPlus = {
    scrollToSection,
    showNotification,
    toggleDarkMode,
    Utils,
    // Novas funções
    switchProfileTab,
    openChat,
    openReview,
    showAuthModal,
    showModal,
    closeModal,
    requestService
};