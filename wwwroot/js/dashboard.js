const API_BASE_URL = 'http://localhost:5002/api';

window.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        window.location.href = window.location.origin + '/index.html';
        return;
    }

    loadUserData();
    loadTokenInfo();
});

async function loadUserData() {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        console.error('Token não encontrado no localStorage');
        return;
    }

    console.log('Token encontrado:', token.substring(0, 20) + '...');

    try {
        const response = await fetch(`${API_BASE_URL}/users/me`, {
            headers: {
                'Authorization': `Bearer ${token.trim()}`
            }
        });

        if (response.status === 401) {
            await refreshToken();
            return;
        }

        const data = await response.json();

        if (data.success && data.data) {
            const user = data.data;
            const userInfo = document.getElementById('userInfo');
            userInfo.textContent = `${user.userName || user.email}`;

            const userDataDiv = document.getElementById('userData');
            userDataDiv.innerHTML = `
                <div class="user-data-item">
                    <span class="user-data-label">ID:</span>
                    <span class="user-data-value">${user.id}</span>
                </div>
                <div class="user-data-item">
                    <span class="user-data-label">Nome de Usuário:</span>
                    <span class="user-data-value">${user.userName}</span>
                </div>
                <div class="user-data-item">
                    <span class="user-data-label">Email:</span>
                    <span class="user-data-value">${user.email}</span>
                </div>
                <div class="user-data-item">
                    <span class="user-data-label">Nome Completo:</span>
                    <span class="user-data-value">${user.fullName || 'Não informado'}</span>
                </div>
                <div class="user-data-item">
                    <span class="user-data-label">Permissões:</span>
                    <span class="user-data-value">
                        ${user.roles.map(role => `<span class="role-badge">${role}</span>`).join('')}
                    </span>
                </div>
            `;
        }
    } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        document.getElementById('userData').innerHTML = '<p style="color: var(--error-color);">Erro ao carregar dados</p>';
    }
}

async function loadTokenInfo() {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        console.error('Token não encontrado no localStorage');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/protected/token-info`, {
            headers: {
                'Authorization': `Bearer ${token.trim()}`
            }
        });

        if (response.status === 401) {
            await refreshToken();
            return;
        }

        const data = await response.json();

        if (data.success && data.data) {
            const tokenInfoDiv = document.getElementById('tokenInfo');
            tokenInfoDiv.innerHTML = `
                <div class="user-data-item">
                    <span class="user-data-label">User ID:</span>
                    <span class="user-data-value">${data.data.userId}</span>
                </div>
                <div class="user-data-item">
                    <span class="user-data-label">Email:</span>
                    <span class="user-data-value">${data.data.email}</span>
                </div>
                <div class="user-data-item">
                    <span class="user-data-label">Roles:</span>
                    <span class="user-data-value">
                        ${data.data.roles.map(role => `<span class="role-badge">${role}</span>`).join('')}
                    </span>
                </div>
            `;
        }
    } catch (error) {
        console.error(error);
    }
}

async function testEndpoint(type) {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        alert('Você precisa estar logado!');
        return;
    }

    const endpointMap = {
        'public': '/protected/public',
        'admin': '/protected/admin',
        'manager': '/protected/manager',
        'token-info': '/protected/token-info'
    };

    const endpoint = endpointMap[type];
    if (!endpoint) return;

    const responseDiv = document.getElementById('apiResponse');
    responseDiv.textContent = 'Carregando...';

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Authorization': `Bearer ${token.trim()}`
            }
        });

        const data = await response.json();
        responseDiv.textContent = JSON.stringify(data, null, 2);

        if (response.status === 401) {
            await refreshToken();
        }
    } catch (error) {
        responseDiv.textContent = `Erro: ${error.message}`;
    }
}

async function refreshToken() {
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    if (!refreshToken) {
        logout();
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                accessToken,
                refreshToken
            })
        });

        const data = await response.json();

        if (response.ok && data.success) {
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('user', JSON.stringify(data.user));
            loadUserData();
            loadTokenInfo();
        } else {
            logout();
        }
    } catch (error) {
        console.error(error);
        logout();
    }
}

async function logout() {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (refreshToken) {
        try {
            await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
                },
                body: JSON.stringify(refreshToken)
            });
        } catch (error) {
            console.error(error);
        }
    }

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    window.location.href = window.location.origin + '/index.html';
}

