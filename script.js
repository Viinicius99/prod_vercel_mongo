// Elementos do DOM
const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const userArea = document.getElementById('user-area');
const messageDiv = document.getElementById('message');

const showLoginLink = document.getElementById('show-login');
const showSignupLink = document.getElementById('show-signup');
const logoutBtn = document.getElementById('logout-btn');

const signupFormElement = document.getElementById('signupForm');
const loginFormElement = document.getElementById('loginForm');

// Armazenamento local (simulando banco de dados)
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    checkCurrentUser();
});

// Toggle entre formulários
showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    clearMessage();
});

showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    clearMessage();
});

// Cadastro
signupFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim().toLowerCase();
    const password = document.getElementById('signup-password').value;

    // Validações
    if (name.length < 2) {
        showMessage('Nome deve ter pelo menos 2 caracteres', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('Senha deve ter pelo menos 6 caracteres', 'error');
        return;
    }

    // Verificar se email já existe
    if (users.find(user => user.email === email)) {
        showMessage('Email já cadastrado!', 'error');
        return;
    }

    // Criar novo usuário
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password // Em produção, use hash!
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    showMessage('Cadastro realizado com sucesso!', 'success');
    signupFormElement.reset();

    // Auto login após cadastro
    setTimeout(() => {
        loginUser(newUser);
    }, 1000);
});

// Login
loginFormElement.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    // Buscar usuário
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        loginUser(user);
        showMessage('Login realizado com sucesso!', 'success');
    } else {
        showMessage('Email ou senha incorretos!', 'error');
    }
});

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    currentUser = null;
    
    userArea.classList.add('hidden');
    signupForm.classList.remove('hidden');
    
    showMessage('Logout realizado com sucesso!', 'success');
    
    setTimeout(() => {
        clearMessage();
    }, 2000);
});

// Funções auxiliares
function loginUser(user) {
    currentUser = {
        id: user.id,
        name: user.name,
        email: user.email
    };
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    document.getElementById('user-name').textContent = currentUser.name;
    document.getElementById('user-email').textContent = currentUser.email;
    
    signupForm.classList.add('hidden');
    loginForm.classList.add('hidden');
    userArea.classList.remove('hidden');
    
    loginFormElement.reset();
}

function checkCurrentUser() {
    if (currentUser) {
        document.getElementById('user-name').textContent = currentUser.name;
        document.getElementById('user-email').textContent = currentUser.email;
        
        signupForm.classList.add('hidden');
        loginForm.classList.add('hidden');
        userArea.classList.remove('hidden');
    }
}

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
}

function clearMessage() {
    messageDiv.textContent = '';
    messageDiv.className = 'message';
    messageDiv.style.display = 'none';
}
