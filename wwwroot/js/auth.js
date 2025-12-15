const API_BASE_URL = 'http://localhost:5002/api';

console.log('auth.js carregado');

function showLogin() {
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('registerForm').classList.remove('active');
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
    document.querySelectorAll('.tab-btn')[1].classList.remove('active');
    clearMessage();
}

function showRegister() {
    document.getElementById('registerForm').classList.add('active');
    document.getElementById('loginForm').classList.remove('active');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
    document.querySelectorAll('.tab-btn')[0].classList.remove('active');
    clearMessage();
}

function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    setTimeout(clearMessage, 5000);
}

function clearMessage() {
    const messageDiv = document.getElementById('message');
    messageDiv.className = 'message';
    messageDiv.textContent = '';
}

async function handleLogin(event) {
    console.log('handleLogin chamado');
    event.preventDefault();
    clearMessage();

    const emailOrUserName = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    console.log('Tentando fazer login com:', emailOrUserName);
    
    if (!emailOrUserName || !password) {
        showMessage('Preencha todos os campos', 'error');
        return;
    }

    try {
        console.log('Fazendo requisição para:', `${API_BASE_URL}/auth/login`);
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                emailOrUserName,
                password
            })
        });
        
        console.log('Resposta recebida, status:', response.status);

        if (!response.ok && response.status !== 200) {
            const errorData = await response.json().catch(() => ({}));
            showMessage(errorData.message || `Erro ${response.status}: ${response.statusText}`, 'error');
            return;
        }

        const data = await response.json();
        console.log('Login response:', data);

        if (data.success && data.accessToken) {
            const token = data.accessToken.trim();
            localStorage.setItem('accessToken', token);
            localStorage.setItem('refreshToken', (data.refreshToken || '').trim());
            localStorage.setItem('user', JSON.stringify(data.user || {}));
            console.log('Token salvo:', token.substring(0, 20) + '...');

            showMessage('Login realizado! Redirecionando...', 'success');
            setTimeout(() => {
                window.location.href = window.location.origin + '/dashboard.html';
            }, 800);
        } else {
            showMessage(data.message || 'Erro ao fazer login', 'error');
            console.error('Login failed:', data);
        }
    } catch (error) {
        showMessage('Erro de conexão. Verifique se a API está rodando.', 'error');
        console.error('Login error:', error);
    }
}

async function handleRegister(event) {
    event.preventDefault();
    clearMessage();

    const userName = document.getElementById('regUserName').value;
    const email = document.getElementById('regEmail').value;
    const fullName = document.getElementById('regFullName').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (password !== confirmPassword) {
        showMessage('As senhas não coincidem', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userName,
                email,
                fullName: fullName || null,
                password,
                confirmPassword
            })
        });

        if (!response.ok && response.status !== 200) {
            const errorData = await response.json().catch(() => ({}));
            showMessage(errorData.message || `Erro ${response.status}: ${response.statusText}`, 'error');
            return;
        }

        const data = await response.json();
        console.log('Register response:', data);

        if (data.success && data.accessToken) {
            const token = data.accessToken.trim();
            localStorage.setItem('accessToken', token);
            localStorage.setItem('refreshToken', (data.refreshToken || '').trim());
            localStorage.setItem('user', JSON.stringify(data.user || {}));
            console.log('Token salvo:', token.substring(0, 20) + '...');

            showMessage('Registro realizado! Redirecionando...', 'success');
            setTimeout(() => {
                window.location.href = window.location.origin + '/dashboard.html';
            }, 800);
        } else {
            showMessage(data.message || 'Erro ao registrar', 'error');
            console.error('Register failed:', data);
        }
    } catch (error) {
        showMessage('Erro de conexão. Verifique se a API está rodando.', 'error');
        console.error('Register error:', error);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    console.log('DOM carregado');
    const token = localStorage.getItem('accessToken');
    if (token) {
        console.log('Token encontrado, redirecionando...');
        window.location.href = window.location.origin + '/dashboard.html';
    } else {
        console.log('Nenhum token encontrado');
    }
});

// Garantir que as funções estejam no escopo global
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.showLogin = showLogin;
window.showRegister = showRegister;

