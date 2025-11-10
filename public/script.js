// URL da API (muda automaticamente entre local e produção)
const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3000/api' 
    : '/api';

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

// Usuário logado (armazenado localmente)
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
signupFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;

    // Desabilitar botão durante requisição
    const submitBtn = signupFormElement.querySelector('.btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Cadastrando...';

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (data.success) {
            showMessage(data.message, 'success');
            signupFormElement.reset();
            
            // Auto login após cadastro
            setTimeout(() => {
                loginUser(data.user);
            }, 1000);
        } else {
            showMessage(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro no cadastro:', error);
        showMessage('Erro ao conectar com o servidor. Tente novamente.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Cadastrar';
    }
});

// Login
loginFormElement.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    // Desabilitar botão durante requisição
    const submitBtn = loginFormElement.querySelector('.btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Entrando...';

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.success) {
            loginUser(data.user);
            showMessage(data.message, 'success');
            loginFormElement.reset();
        } else {
            showMessage(data.message, 'error');
        }
    } catch (error) {
        console.error('Erro no login:', error);
        showMessage('Erro ao conectar com o servidor. Tente novamente.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Entrar';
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
