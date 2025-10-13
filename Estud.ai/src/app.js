// Application State
let currentUser = null;
let isLoggedIn = false;
let posts = [];
let studyGroups = [];
let opportunities = [];

// Demo credentials
const demoCredentials = {
    user: { email: 'usuario@estud.ai', password: 'usuario123' },
    admin: { email: 'admin@estud.ai', password: 'admin123' }
};

// Platform objectives
const objectives = [
    {
        title: "Suporte IA para Dúvidas",
        description: "Atender 60% das dúvidas com ganho de 30% no tempo de resposta",
        status: "Em Progresso",
        progress: 85,
        target: "9 meses",
        icon: "bi-robot"
    },
    {
        title: "Tutoria Colaborativa",
        description: "Estabelecer 20 grupos de estudo com 50% de participação dos novatos",
        status: "Atingido",
        progress: 100,
        target: "2º semestre",
        icon: "bi-people"
    },
    {
        title: "Recomendações Inteligentes",
        description: "Atender 80% dos usuários ativos com recomendações personalizadas",
        status: "Em Progresso",
        progress: 70,
        target: "1 ano",
        icon: "bi-brain"
    },
    {
        title: "Oportunidades de Trabalho",
        description: "Recomendar 3 oportunidades para 50% dos usuários",
        status: "Em Progresso",
        progress: 60,
        target: "1 ano",
        icon: "bi-briefcase"
    },
    {
        title: "Dashboard Administrativo",
        description: "5 KPIs principais com relatórios mensais automáticos",
        status: "Concluído",
        progress: 100,
        target: "3º mês",
        icon: "bi-bar-chart"
    }
];

// Sample posts
const samplePosts = [
    {
        id: '1',
        author: {
            name: 'Ana Silva',
            username: 'ana_silva',
            avatar: 'AS',
            course: 'Ciência da Computação',
            semester: '6º semestre'
        },
        content: 'Acabei de finalizar meu projeto de Machine Learning! 🎉 Consegui uma precisão de 94% no modelo de classificação de imagens. Obrigada ao grupo de estudos pela ajuda!',
        type: 'achievement',
        timestamp: '2024-09-15T10:30:00Z',
        likes: 42,
        comments: 8,
        shares: 3,
        liked: false,
        bookmarked: true,
        tags: ['MachineLearning', 'IA', 'Projeto']
    },
    {
        id: '2',
        author: {
            name: 'Carlos Mendes',
            username: 'carlos_dev',
            avatar: 'CM',
            course: 'Engenharia de Software',
            semester: '4º semestre'
        },
        content: 'Alguém pode me ajudar com estruturas de dados? Estou tendo dificuldades com árvores AVL. Preciso entregar o trabalho até sexta-feira!',
        type: 'question',
        timestamp: '2024-09-15T09:15:00Z',
        likes: 12,
        comments: 15,
        shares: 2,
        liked: true,
        bookmarked: false,
        tags: ['EstruturasDados', 'Árvores', 'Ajuda']
    },
    {
        id: '3',
        author: {
            name: 'Mariana Costa',
            username: 'mari_design',
            avatar: 'MC',
            course: 'Design Gráfico',
            semester: '3º semestre'
        },
        content: 'Formando grupo de estudos para UX/UI Design! 🎨 Vamos nos reunir toda terça-feira às 19h na biblioteca. Interessados, comentem aqui!',
        type: 'study_group',
        timestamp: '2024-09-15T08:45:00Z',
        likes: 28,
        comments: 12,
        shares: 7,
        liked: false,
        bookmarked: false,
        tags: ['UXDesign', 'UIDesign', 'GrupoDeEstudo']
    }
];

// Sample study groups
const sampleGroups = [
    {
        id: '1',
        name: 'JavaScript Avançado',
        description: 'Estudos focados em conceitos avançados de JavaScript',
        subject: 'Programação',
        level: 'avancado',
        members: 15,
        maxMembers: 20,
        nextSession: '2024-09-20T19:00:00Z',
        location: 'Sala 301'
    },
    {
        id: '2',
        name: 'Cálculo II',
        description: 'Resolução de exercícios e esclarecimento de dúvidas',
        subject: 'Matemática',
        level: 'intermediario',
        members: 8,
        maxMembers: 12,
        nextSession: '2024-09-18T18:30:00Z',
        location: 'Biblioteca'
    },
    {
        id: '3',
        name: 'Preparação TCC',
        description: 'Apoio na elaboração do Trabalho de Conclusão de Curso',
        subject: 'Metodologia',
        level: 'avancado',
        members: 6,
        maxMembers: 10,
        nextSession: '2024-09-22T14:00:00Z',
        location: 'Sala 205'
    }
];

// Sample opportunities
const sampleOpportunities = [
    {
        id: '1',
        title: 'Desenvolvedor Frontend Jr.',
        company: 'TechCorp',
        location: 'São Paulo, SP',
        type: 'Estágio',
        description: 'Oportunidade para trabalhar com React e TypeScript',
        requirements: ['React', 'JavaScript', 'CSS'],
        salary: 'R$ 1.200 - R$ 1.800',
        postedDate: '2024-09-10'
    },
    {
        id: '2',
        title: 'Analista de Dados',
        company: 'DataTech',
        location: 'Rio de Janeiro, RJ',
        type: 'Trainee',
        description: 'Análise de dados e criação de dashboards',
        requirements: ['Python', 'SQL', 'Power BI'],
        salary: 'R$ 2.000 - R$ 2.800',
        postedDate: '2024-09-12'
    },
    {
        id: '3',
        title: 'Designer UX/UI',
        company: 'Creative Studio',
        location: 'Remote',
        type: 'Freelancer',
        description: 'Criação de interfaces para aplicativos móveis',
        requirements: ['Figma', 'Adobe XD', 'Prototipagem'],
        salary: 'R$ 80 - R$ 120/hora',
        postedDate: '2024-09-14'
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize sample data
    posts = [...samplePosts];
    studyGroups = [...sampleGroups];
    opportunities = [...sampleOpportunities];
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize objectives
    renderObjectives();
}

function setupEventListeners() {
    // Login forms
    document.getElementById('userLoginForm').addEventListener('submit', (e) => handleLogin(e, 'user'));
    document.getElementById('adminLoginForm').addEventListener('submit', (e) => handleLogin(e, 'admin'));
    
    // Chat input
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
}

// Authentication functions
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.className = 'bi bi-eye-slash';
    } else {
        input.type = 'password';
        button.className = 'bi bi-eye';
    }
}

function fillDemoCredentials(type) {
    const credentials = demoCredentials[type];
    if (type === 'user') {
        document.getElementById('userEmail').value = credentials.email;
        document.getElementById('userPassword').value = credentials.password;
    } else {
        document.getElementById('adminEmail').value = credentials.email;
        document.getElementById('adminPassword').value = credentials.password;
    }
}

function handleLogin(e, userType) {
    e.preventDefault();
    
    const emailField = userType === 'user' ? 'userEmail' : 'adminEmail';
    const passwordField = userType === 'user' ? 'userPassword' : 'adminPassword';
    
    const email = document.getElementById(emailField).value;
    const password = document.getElementById(passwordField).value;
    
    // Simple validation (in real app, this would be server-side)
    const validCredentials = demoCredentials[userType];
    if (email === validCredentials.email && password === validCredentials.password) {
        login(userType, {
            email: email,
            name: userType === 'admin' ? 'Administrador' : 'Usuário',
            type: userType
        });
    } else {
        alert('Credenciais inválidas!');
    }
}

function login(userType, userData) {
    currentUser = userData;
    isLoggedIn = true;
    
    // Hide login screen, show main app
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    
    // Update UI for user type
    updateUIForUserType(userType);
    
    // Initialize content
    if (userType === 'user') {
        renderTimeline();
        renderStudyGroups();
        renderOpportunities();
    }
    
    // Set welcome message
    document.getElementById('userName').textContent = userData.name;
    document.getElementById('userTypeBadge').textContent = userType === 'admin' ? 'Admin' : 'Usuário';
    document.getElementById('userTypeBadge').className = `badge ${userType === 'admin' ? 'bg-primary' : 'bg-secondary'}`;
    
    document.getElementById('welcomeMessage').textContent = `Bem-vindo ao Estud.AI${userData.name ? `, ${userData.name}` : ''}`;
    document.getElementById('welcomeDescription').textContent = userType === 'admin' 
        ? 'Painel administrativo para gerenciar e monitorar a plataforma educacional'
        : 'Uma plataforma educacional completa com inteligência artificial para otimizar seu aprendizado';
}

function updateUIForUserType(userType) {
    // Show/hide tabs based on user type
    const userTabs = document.querySelectorAll('[data-user-type="user"]');
    const adminTabs = document.querySelectorAll('[data-user-type="admin"]');
    
    if (userType === 'user') {
        userTabs.forEach(tab => tab.style.display = 'block');
        adminTabs.forEach(tab => tab.style.display = 'none');
        document.getElementById('userFeatures').style.display = 'block';
        document.getElementById('adminFeatures').style.display = 'none';
    } else {
        userTabs.forEach(tab => tab.style.display = 'none');
        adminTabs.forEach(tab => tab.style.display = 'block');
        document.getElementById('userFeatures').style.display = 'none';
        document.getElementById('adminFeatures').style.display = 'block';
        
        // Switch to admin dashboard
        switchTab('adminDashboard');
    }
}

function logout() {
    currentUser = null;
    isLoggedIn = false;
    
    // Show login screen, hide main app
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('mainApp').classList.add('hidden');
    
    // Reset forms
    document.getElementById('userLoginForm').reset();
    document.getElementById('adminLoginForm').reset();
    
    // Reset to overview tab
    switchTab('overview');
}

// Navigation functions
function switchTab(tabName) {
    // Remove active class from all tabs
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked tab
    document.querySelector(`[data-bs-target="#${tabName}"]`).classList.add('active');
    
    // Show correct tab content
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('show', 'active');
    });
    
    document.getElementById(tabName).classList.add('show', 'active');
}

// Render functions
function renderObjectives() {
    const container = document.getElementById('objectivesContainer');
    container.innerHTML = objectives.map(objective => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100">
                <div class="card-header">
                    <div class="d-flex align-items-center">
                        <div class="feature-icon me-3">
                            <i class="${objective.icon} fs-5"></i>
                        </div>
                        <div class="flex-grow-1">
                            <h6 class="card-title mb-1">${objective.title}</h6>
                            <div class="d-flex align-items-center gap-2">
                                <span class="badge ${getStatusBadgeClass(objective.status)}">${objective.status}</span>
                                <small class="text-muted">
                                    <i class="bi bi-clock me-1"></i>${objective.target}
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card-body">
                    <p class="card-text small text-muted">${objective.description}</p>
                    <div class="mt-3">
                        <div class="d-flex justify-content-between small mb-2">
                            <span>Progresso</span>
                            <span>${objective.progress}%</span>
                        </div>
                        <div class="progress">
                            <div class="progress-bar" style="width: ${objective.progress}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function getStatusBadgeClass(status) {
    switch(status) {
        case 'Concluído': return 'bg-success';
        case 'Atingido': return 'bg-primary';
        case 'Em Progresso': return 'bg-warning';
        default: return 'bg-secondary';
    }
}

function renderTimeline() {
    const container = document.getElementById('timelinePosts');
    container.innerHTML = posts.map(post => `
        <div class="card mb-4">
            <div class="card-header">
                <div class="d-flex justify-content-between align-items-start">
                    <div class="d-flex align-items-start">
                        <div class="avatar me-3">${post.author.avatar}</div>
                        <div>
                            <div class="d-flex align-items-center gap-2">
                                <strong>${post.author.name}</strong>
                                <small class="text-muted">@${post.author.username}</small>
                                <small class="text-muted">•</small>
                                <small class="text-muted">${formatTimeAgo(post.timestamp)}</small>
                            </div>
                            <div class="d-flex align-items-center gap-2 mt-1">
                                <span class="badge bg-light text-dark">${post.author.course}</span>
                                <span class="badge bg-secondary">${post.author.semester}</span>
                                ${post.type !== 'text' ? `<span class="badge ${getPostTypeBadgeClass(post.type)}">${getPostTypeIcon(post.type)} ${formatPostType(post.type)}</span>` : ''}
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-outline-secondary">
                        <i class="bi bi-three-dots"></i>
                    </button>
                </div>
            </div>
            <div class="card-body">
                <p>${post.content}</p>
                ${post.tags && post.tags.length > 0 ? `
                    <div class="mb-3">
                        ${post.tags.map(tag => `<span class="badge bg-light text-dark me-1">#${tag}</span>`).join('')}
                    </div>
                ` : ''}
                <div class="post-actions d-flex justify-content-between align-items-center pt-2 border-top">
                    <div class="d-flex gap-4">
                        <button class="btn ${post.liked ? 'active text-danger' : ''}" onclick="toggleLike('${post.id}')">
                            <i class="bi bi-heart${post.liked ? '-fill' : ''}"></i>
                            <span class="ms-1">${post.likes}</span>
                        </button>
                        <button class="btn">
                            <i class="bi bi-chat"></i>
                            <span class="ms-1">${post.comments}</span>
                        </button>
                        <button class="btn">
                            <i class="bi bi-share"></i>
                            <span class="ms-1">${post.shares}</span>
                        </button>
                    </div>
                    <button class="btn ${post.bookmarked ? 'active text-primary' : ''}" onclick="toggleBookmark('${post.id}')">
                        <i class="bi bi-bookmark${post.bookmarked ? '-fill' : ''}"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderStudyGroups() {
    const container = document.getElementById('studyGroupsContainer');
    container.innerHTML = studyGroups.map(group => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100">
                <div class="card-header">
                    <h5 class="card-title mb-1">${group.name}</h5>
                    <small class="text-muted">${group.subject} • ${formatLevel(group.level)}</small>
                </div>
                <div class="card-body">
                    <p class="card-text">${group.description}</p>
                    <div class="mb-3">
                        <small class="text-muted">Próxima sessão:</small>
                        <div><i class="bi bi-calendar me-2"></i>${formatDate(group.nextSession)}</div>
                        <div><i class="bi bi-geo-alt me-2"></i>${group.location}</div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted">${group.members}/${group.maxMembers} membros</small>
                        <button class="btn btn-primary btn-sm">Participar</button>
                    </div>
                    <div class="progress mt-2" style="height: 4px;">
                        <div class="progress-bar" style="width: ${(group.members / group.maxMembers) * 100}%"></div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function renderOpportunities() {
    const container = document.getElementById('opportunitiesContainer');
    container.innerHTML = opportunities.map(opportunity => `
        <div class="col-md-6 col-lg-4 mb-4">
            <div class="card h-100">
                <div class="card-header">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 class="card-title mb-1">${opportunity.title}</h5>
                            <small class="text-muted">${opportunity.company}</small>
                        </div>
                        <span class="badge ${getOpportunityTypeBadge(opportunity.type)}">${opportunity.type}</span>
                    </div>
                </div>
                <div class="card-body">
                    <p class="card-text">${opportunity.description}</p>
                    <div class="mb-3">
                        <small class="text-muted d-block mb-1">Requisitos:</small>
                        <div>
                            ${opportunity.requirements.map(req => `<span class="badge bg-light text-dark me-1">${req}</span>`).join('')}
                        </div>
                    </div>
                    <div class="mb-3">
                        <div><i class="bi bi-geo-alt me-2"></i>${opportunity.location}</div>
                        <div><i class="bi bi-cash me-2"></i>${opportunity.salary}</div>
                        <div><small class="text-muted">Publicado em ${formatDate(opportunity.postedDate)}</small></div>
                    </div>
                    <button class="btn btn-primary w-100">Candidatar-se</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Chat functions
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Simulate AI response
    setTimeout(() => {
        const responses = [
            "Entendi sua pergunta! Posso te ajudar com isso. Que área específica você gostaria de explorar?",
            "Ótima questão! Baseado no seu perfil, recomendo começar pelos fundamentos. Quer que eu elabore um plano de estudos?",
            "Vejo que você está interessado nesse tópico. Tenho alguns materiais relevantes que podem te ajudar. Gostaria de ver?",
            "Essa é uma dúvida comum entre estudantes. Deixe-me explicar de forma mais detalhada..."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage(randomResponse, 'ai');
    }, 1000);
}

function addChatMessage(message, sender) {
    const container = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `chat-message ${sender}`;
    
    if (sender === 'user') {
        messageElement.innerHTML = `
            <div class="d-flex align-items-start justify-content-end">
                <div class="bg-primary text-white p-3 rounded me-3">
                    <p class="mb-0">${message}</p>
                </div>
                <div class="avatar bg-secondary">
                    <i class="bi bi-person"></i>
                </div>
            </div>
        `;
    } else {
        messageElement.innerHTML = `
            <div class="d-flex align-items-start">
                <div class="avatar bg-primary me-3">
                    <i class="bi bi-robot"></i>
                </div>
                <div class="bg-light p-3 rounded">
                    <p class="mb-0">${message}</p>
                </div>
            </div>
        `;
    }
    
    container.appendChild(messageElement);
    container.scrollTop = container.scrollHeight;
}

// Post functions
function createPost() {
    const type = document.getElementById('postType').value;
    const content = document.getElementById('postContent').value.trim();
    const tags = document.getElementById('postTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
    
    if (!content) return;
    
    const newPost = {
        id: Date.now().toString(),
        author: {
            name: 'Você',
            username: 'user',
            avatar: 'VC',
            course: 'Seu Curso',
            semester: 'Seu Semestre'
        },
        content: content,
        type: type,
        timestamp: new Date().toISOString(),
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false,
        bookmarked: false,
        tags: tags
    };
    
    posts.unshift(newPost);
    renderTimeline();
    
    // Close modal and reset form
    const modal = bootstrap.Modal.getInstance(document.getElementById('createPostModal'));
    modal.hide();
    document.getElementById('createPostForm').reset();
}

function createGroup() {
    const name = document.getElementById('groupName').value.trim();
    const description = document.getElementById('groupDescription').value.trim();
    const subject = document.getElementById('groupSubject').value.trim();
    const level = document.getElementById('groupLevel').value;
    
    if (!name || !description || !subject) return;
    
    const newGroup = {
        id: Date.now().toString(),
        name: name,
        description: description,
        subject: subject,
        level: level,
        members: 1,
        maxMembers: 15,
        nextSession: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        location: 'A definir'
    };
    
    studyGroups.unshift(newGroup);
    renderStudyGroups();
    
    // Close modal and reset form
    const modal = bootstrap.Modal.getInstance(document.getElementById('createGroupModal'));
    modal.hide();
    document.getElementById('createGroupForm').reset();
}

function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        renderTimeline();
    }
}

function toggleBookmark(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.bookmarked = !post.bookmarked;
        renderTimeline();
    }
}

// Utility functions
function formatTimeAgo(timestamp) {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - postTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
        return `${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
        return `${Math.floor(diffInMinutes / 60)}h`;
    } else {
        return `${Math.floor(diffInMinutes / 1440)}d`;
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatLevel(level) {
    const levels = {
        'iniciante': 'Iniciante',
        'intermediario': 'Intermediário',
        'avancado': 'Avançado'
    };
    return levels[level] || level;
}

function formatPostType(type) {
    const types = {
        'achievement': 'Conquista',
        'question': 'Pergunta',
        'study_group': 'Grupo',
        'resource': 'Recurso'
    };
    return types[type] || type;
}

function getPostTypeIcon(type) {
    const icons = {
        'achievement': '<i class="bi bi-trophy"></i>',
        'question': '<i class="bi bi-question-circle"></i>',
        'study_group': '<i class="bi bi-people"></i>',
        'resource': '<i class="bi bi-book"></i>'
    };
    return icons[type] || '';
}

function getPostTypeBadgeClass(type) {
    const classes = {
        'achievement': 'bg-warning text-dark',
        'question': 'bg-info text-dark',
        'study_group': 'bg-success',
        'resource': 'bg-primary'
    };
    return classes[type] || 'bg-secondary';
}

function getOpportunityTypeBadge(type) {
    const badges = {
        'Estágio': 'bg-primary',
        'Trainee': 'bg-success',
        'Freelancer': 'bg-warning text-dark',
        'CLT': 'bg-info'
    };
    return badges[type] || 'bg-secondary';
}