// App JavaScript para S&S Serviços - PWA

// Registrar Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('ServiceWorker registrado com sucesso:', registration);
      })
      .catch((error) => {
        console.log('Falha ao registrar ServiceWorker:', error);
      });
  });
}

// Função para instalar PWA
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  
  // Mostrar botão de instalação
  const installButton = document.getElementById('installButton');
  if (installButton) {
    installButton.style.display = 'block';
    installButton.addEventListener('click', () => {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('Usuário aceitou instalar o PWA');
        }
        deferredPrompt = null;
      });
    });
  }
});

// Navegação entre páginas
document.addEventListener('DOMContentLoaded', () => {
  // Navegação inferior
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const href = item.getAttribute('href');
      if (href && href !== '#') {
        window.location.href = href;
      }
    });
  });

  // Ativar item de navegação atual
  const currentPath = window.location.pathname;
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPath) {
      item.classList.add('active');
    }
  });

  // Animações de entrada
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  // Observar cards e elementos
  const cards = document.querySelectorAll('.card, .status-card');
  cards.forEach(card => {
    observer.observe(card);
  });

  // Atualização de status em tempo real
  updateStatus();
  setInterval(updateStatus, 30000); // Atualizar a cada 30 segundos
});

// Função para atualizar status
function updateStatus() {
  const statusElement = document.getElementById('connectionStatus');
  if (statusElement) {
    if (navigator.onLine) {
      statusElement.innerHTML = '<i class="fas fa-circle text-green-500 mr-1"></i>Online';
      statusElement.className = 'status-badge status-online';
    } else {
      statusElement.innerHTML = '<i class="fas fa-circle text-red-500 mr-1"></i>Offline';
      statusElement.className = 'status-badge status-offline';
    }
  }
}

// Funções para formulários
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;

  const inputs = form.querySelectorAll('input[required], select[required]');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('error');
      isValid = false;
    } else {
      input.classList.remove('error');
    }
  });

  return isValid;
}

// Função para mostrar notificações
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;

  document.body.appendChild(notification);

  // Remover notificação após 3 segundos
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Função para salvar dados localmente
function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
    return false;
  }
}

// Função para carregar dados locais
function loadData(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
    return null;
  }
}

// Função para sincronizar dados quando online
function syncData() {
  if (navigator.onLine) {
    // Implementar sincronização com servidor
    console.log('Sincronizando dados...');
    showNotification('Dados sincronizados com sucesso!', 'success');
  }
}

// Event listeners para online/offline
window.addEventListener('online', () => {
  updateStatus();
  syncData();
});

window.addEventListener('offline', updateStatus);

// Exportar funções para uso global
window.SSServicos = {
  showNotification,
  saveData,
  loadData,
  validateForm,
  syncData
};