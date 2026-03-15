import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

type Bindings = {
  DB: D1Database;
}

const app = new Hono<{ Bindings: Bindings }>()

// Servir arquivos estáticos
app.use('/static/*', serveStatic({ root: './public' }))
app.use('/manifest.json', serveStatic({ path: './public/manifest.json' }))
app.use('/sw.js', serveStatic({ path: './public/sw.js' }))

// Página principal com layout completo
app.get('/', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>S&S Serviços - Assistência Técnica</title>
    <meta name="description" content="App para gestão de assistência técnica em sistemas tintométricos">
    <meta name="theme-color" content="#1e40af">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="S&S Serviços">
    
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Font Awesome -->
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    
    <!-- Custom Styles -->
    <style>
      :root {
        --primary-color: #1e40af;
        --primary-dark: #1e3a8a;
      }
      
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      
      .ios-install-prompt {
        display: none;
      }
      
      @supports (-webkit-touch-callout: none) {
        .ios-install-prompt {
          display: block;
          position: fixed;
          bottom: 80px;
          left: 50%;
          transform: translateX(-50%);
          background: #1e40af;
          color: white;
          padding: 12px 20px;
          border-radius: 25px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          z-index: 1000;
          font-size: 14px;
          max-width: 280px;
          text-align: center;
        }
      }
    </style>
</head>
<body class="bg-gray-100 min-h-screen">
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <!-- Header -->
        <header class="bg-white shadow-lg border-b-4 border-blue-600">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-tools text-white text-xl"></i>
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">S&S Serviços</h1>
                            <p class="text-sm text-gray-600">Assistência Técnica Tintométrica</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            <i class="fas fa-circle text-green-500 mr-1"></i>
                            Online
                        </span>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="max-w-4xl mx-auto px-4 py-6">
            <!-- Status Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-600 text-sm">Chamados Hoje</p>
                            <p class="text-3xl font-bold text-blue-600">12</p>
                        </div>
                        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-calendar-day text-blue-600 text-xl"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-600 text-sm">Concluídos</p>
                            <p class="text-3xl font-bold text-green-600">8</p>
                        </div>
                        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-check-circle text-green-600 text-xl"></i>
                        </div>
                    </div>
                </div>

                <div class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-600 text-sm">Pendentes</p>
                            <p class="text-3xl font-bold text-orange-600">4</p>
                        </div>
                        <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            <i class="fas fa-clock text-orange-600 text-xl"></i>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-bolt text-yellow-500 mr-2"></i>
                    Ações Rápidas
                </h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <button onclick="window.location.href='/cadastro-cliente'" class="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                        <i class="fas fa-user-plus text-blue-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Novo Cliente</span>
                    </button>
                    <button onclick="alert('Nova OS - Em desenvolvimento')" class="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer">
                        <i class="fas fa-wrench text-green-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Nova OS</span>
                    </button>
                    <button onclick="alert('Buscar OS - Em desenvolvimento')" class="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors cursor-pointer">
                        <i class="fas fa-search text-purple-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Buscar OS</span>
                    </button>
                    <button onclick="alert('Relatórios - Em desenvolvimento')" class="flex flex-col items-center p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors cursor-pointer">
                        <i class="fas fa-chart-line text-red-600 text-2xl mb-2"></i>
                        <span class="text-sm font-medium text-gray-700">Relatórios</span>
                    </button>
                </div>
            </div>

            <!-- Recent Activities -->
            <div class="bg-white rounded-xl shadow-lg p-6">
                <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
                    <i class="fas fa-history text-indigo-500 mr-2"></i>
                    Atividades Recentes
                </h2>
                <div class="space-y-3">
                    <div class="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                            <i class="fas fa-user text-blue-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">João Silva</p>
                            <p class="text-sm text-gray-600">Cadastro realizado - Tintométrica ABC</p>
                            <p class="text-xs text-gray-500">Há 15 minutos</p>
                        </div>
                    </div>
                    <div class="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                            <i class="fas fa-check text-green-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">OS #1234</p>
                            <p class="text-sm text-gray-600">Manutenção concluída - Sistema XPTO</p>
                            <p class="text-xs text-gray-500">Há 1 hora</p>
                        </div>
                    </div>
                    <div class="flex items-center p-3 bg-gray-50 rounded-lg">
                        <div class="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                            <i class="fas fa-clock text-orange-600"></i>
                        </div>
                        <div class="flex-1">
                            <p class="font-medium text-gray-800">Maria Santos</p>
                            <p class="text-sm text-gray-600">Aguardando peças - Calibração</p>
                            <p class="text-xs text-gray-500">Há 2 horas</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <!-- Bottom Navigation -->
        <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div class="max-w-4xl mx-auto px-4 py-2">
                <div class="flex justify-around">
                    <button class="flex flex-col items-center p-2 text-blue-600">
                        <i class="fas fa-home text-xl mb-1"></i>
                        <span class="text-xs">Início</span>
                    </button>
                    <button onclick="alert('Clientes - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-users text-xl mb-1"></i>
                        <span class="text-xs">Clientes</span>
                    </button>
                    <button onclick="alert('OS - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-tasks text-xl mb-1"></i>
                        <span class="text-xs">OS</span>
                    </button>
                    <button onclick="alert('Config - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-cog text-xl mb-1"></i>
                        <span class="text-xs">Config</span>
                    </button>
                </div>
            </div>
        </nav>

        <!-- Espaço para o bottom nav não sobrepor conteúdo -->
        <div class="h-20"></div>
        
        <!-- iOS Install Prompt -->
        <div class="ios-install-prompt">
            <div style="display: flex; align-items: center; justify-content: space-between;">
                <span>Instalar este app no iPhone</span>
                <button onclick="this.parentElement.parentElement.style.display='none'" style="background: none; border: none; color: white; font-size: 18px; margin-left: 10px;">
                    ×
                </button>
            </div>
            <div style="font-size: 12px; margin-top: 8px; opacity: 0.9;">
                Toque em compartilhar → "Adicionar à Tela de Início"
            </div>
        </div>
    </div>

    <script>
        // Registrar Service Worker para PWA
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

        // Detectar iOS e mostrar instruções de instalação
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
        
        // Funções para os botões
        function novoCliente() {
            alert('Módulo de cadastro de clientes será implementado na próxima fase!');
        }

        function novaOS() {
            alert('Módulo de ordens de serviço será implementado na próxima fase!');
        }

        // Atualizar status de conexão
        function updateStatus() {
            const statusElement = document.querySelector('.bg-green-100');
            if (statusElement) {
                if (navigator.onLine) {
                    statusElement.innerHTML = '<i class="fas fa-circle text-green-500 mr-1"></i>Online';
                } else {
                    statusElement.innerHTML = '<i class="fas fa-circle text-red-500 mr-1"></i>Offline';
                }
            }
        }

        // Atualizar status periodicamente
        updateStatus();
        setInterval(updateStatus, 30000);

        // Event listeners para online/offline
        window.addEventListener('online', updateStatus);
        window.addEventListener('offline', updateStatus);
    </script>
</body>
</html>
  `)
})

// Rota para clientes
app.get('/clientes', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Clientes - S&S Serviços</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-100 min-h-screen">
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header class="bg-white shadow-lg border-b-4 border-blue-600">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-tools text-white text-xl"></i>
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">Clientes</h1>
                            <p class="text-sm text-gray-600">Gerenciamento de Clientes</p>
                        </div>
                    </div>
                    <a href="/cadastro-cliente" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        <i class="fas fa-plus mr-2"></i>
                        Novo Cliente
                    </a>
                </div>
            </div>
        </header>

        <main class="max-w-4xl mx-auto px-4 py-6">
            <div class="bg-white rounded-xl shadow-lg p-6">
                <div class="mb-4">
                    <div class="flex gap-3">
                        <input 
                            type="text" 
                            id="search-input"
                            placeholder="Buscar por CNPJ, razão social ou nome fantasia..." 
                            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <button 
                            onclick="buscarClientes()" 
                            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <i class="fas fa-search mr-2"></i>
                            Buscar
                        </button>
                    </div>
                </div>
                
                <div id="loading" class="hidden text-center py-8">
                    <i class="fas fa-spinner fa-spin text-blue-600 text-2xl mb-4"></i>
                    <p class="text-gray-600">Carregando clientes...</p>
                </div>
                
                <div class="space-y-4" id="lista-clientes">
                    <div class="text-center py-8 text-gray-500">
                        <i class="fas fa-users text-4xl mb-4"></i>
                        <p>Carregando clientes...</p>
                    </div>
                </div>
                
                <!-- Paginação -->
                <div id="pagination" class="flex justify-center items-center gap-2 mt-6">
                    <!-- Paginação será inserida aqui -->
                </div>
            </div>
        </main>

        <!-- Bottom Navigation -->
        <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div class="max-w-4xl mx-auto px-4 py-2">
                <div class="flex justify-around">
                    <a href="/" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-home text-xl mb-1"></i>
                        <span class="text-xs">Início</span>
                    </a>
                    <div class="flex flex-col items-center p-2 text-blue-600">
                        <i class="fas fa-users text-xl mb-1"></i>
                        <span class="text-xs">Clientes</span>
                    </div>
                    <button onclick="alert('OS - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-tasks text-xl mb-1"></i>
                        <span class="text-xs">OS</span>
                    </button>
                    <button onclick="alert('Config - Em desenvolvimento')" class="flex flex-col items-center p-2 text-gray-600 hover:text-blue-600">
                        <i class="fas fa-cog text-xl mb-1"></i>
                        <span class="text-xs">Config</span>
                    </button>
                </div>
            </div>
        </nav>

        <div class="h-20"></div>
    </div>

    <!-- Modal de Confirmação de Exclusão -->
    <div id="delete-modal" class="hidden fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg p-6 max-w-sm mx-4">
            <h3 class="text-lg font-bold text-gray-800 mb-4">Confirmar Exclusão</h3>
            <p class="text-gray-600 mb-6">Tem certeza que deseja excluir este cliente?</p>
            <div class="flex gap-3">
                <button onclick="confirmarExclusao()" class="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Sim, excluir
                </button>
                <button onclick="fecharModal()" class="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                    Cancelar
                </button>
            </div>
        </div>
    </div>
</body>
</html>

<script>
let clientes = [];
let clienteParaExcluir = null;
let paginaAtual = 1;
let totalPaginas = 1;

// Função para formatar CNPJ
function formatarCNPJ(cnpj) {
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
}

// Função para formatar telefone
function formatarTelefone(telefone) {
    if (!telefone) return '';
    return telefone.replace(/(\d{2})(\d{4,5})(\d{4})/, '($1) $2-$3');
}

// Função para formatar CEP
function formatarCEP(cep) {
    if (!cep) return '';
    return cep.replace(/(\d{5})(\d{3})/, '$1-$2');
}

// Função para buscar clientes
async function buscarClientes(pagina = 1, busca = '') {
    const loadingDiv = document.getElementById('loading');
    const listaClientes = document.getElementById('lista-clientes');
    const searchInput = document.getElementById('search-input');
    
    loadingDiv.classList.remove('hidden');
    listaClientes.innerHTML = '';
    
    try {
        const params = new URLSearchParams({
            page: pagina,
            limit: 10,
            search: busca || searchInput.value
        });
        
        const response = await fetch('/api/clientes/list?' + params.toString());
        const data = await response.json();
        
        clientes = data.clientes;
        paginaAtual = pagina;
        totalPaginas = data.totalPages;
        
        if (clientes.length === 0) {
            listaClientes.innerHTML = \`
                <div class="text-center py-8 text-gray-500">
                    <i class="fas fa-users text-4xl mb-4"></i>
                    <p>Nenhum cliente encontrado</p>
                    <a href="/cadastro-cliente" class="text-blue-600 hover:text-blue-800 mt-2 inline-block">
                        Cadastrar primeiro cliente
                    </a>
                </div>
            \`;
        } else {
            listaClientes.innerHTML = clientes.map(cliente => \`
                <div class="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors">
                    <div class="flex justify-between items-start mb-3">
                        <div>
                            <h3 class="font-bold text-gray-800">\${cliente.razao_social}</h3>
                            <p class="text-sm text-gray-600">CNPJ: \${formatarCNPJ(cliente.cnpj)}</p>
                            \${cliente.nome_fantasia ? \`<p class="text-sm text-gray-600">Nome Fantasia: \${cliente.nome_fantasia}</p>\` : ''}
                        </div>
                        <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                            \${cliente.situacao_cadastral || 'Ativo'}
                        </span>
                    </div>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm text-gray-600">
                        <div>
                            <p><i class="fas fa-envelope mr-1"></i> \${cliente.email || 'Não informado'}</p>
                            <p><i class="fas fa-phone mr-1"></i> \${formatarTelefone(cliente.telefone) || 'Não informado'}</p>
                        </div>
                        <div>
                            <p><i class="fas fa-map-marker-alt mr-1"></i> \${cliente.cidade || 'Não informado'}, \${cliente.uf || ''}</p>
                            <p><i class="fas fa-mail-bulk mr-1"></i> CEP: \${formatarCEP(cliente.cep) || 'Não informado'}</p>
                        </div>
                    </div>
                    
                    <div class="flex gap-2">
                        <button 
                            onclick="editarCliente(\${cliente.id})" 
                            class="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
                        >
                            <i class="fas fa-edit mr-1"></i>
                            Editar
                        </button>
                        <button 
                            onclick="confirmarExclusaoCliente(\${cliente.id}, '\${cliente.razao_social}')" 
                            class="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
                        >
                            <i class="fas fa-trash mr-1"></i>
                            Excluir
                        </button>
                    </div>
                </div>
            \`).join('');
            
            atualizarPaginacao();
        }
        
    } catch (error) {
        console.error('Erro ao buscar clientes:', error);
        listaClientes.innerHTML = \`
            <div class="text-center py-8 text-red-600">
                <i class="fas fa-exclamation-triangle text-4xl mb-4"></i>
                <p>Erro ao carregar clientes</p>
                <button onclick="buscarClientes()" class="text-blue-600 hover:text-blue-800 mt-2">
                    Tentar novamente
                </button>
            </div>
        \`;
    } finally {
        loadingDiv.classList.add('hidden');
    }
}

// Função para atualizar paginação
function atualizarPaginacao() {
    const paginationDiv = document.getElementById('pagination');
    
    if (totalPaginas <= 1) {
        paginationDiv.innerHTML = '';
        return;
    }
    
    let html = '';
    
    // Botão anterior
    if (paginaAtual > 1) {
        html += \`<button onclick="mudarPagina(\${paginaAtual - 1})" class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">Anterior</button>\`;
    }
    
    // Páginas
    for (let i = 1; i <= totalPaginas; i++) {
        if (i === paginaAtual) {
            html += \`<span class="px-3 py-1 bg-blue-600 text-white rounded">\${i}</span>\`;
        } else {
            html += \`<button onclick="mudarPagina(\${i})" class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">\${i}</button>\`;
        }
    }
    
    // Botão próximo
    if (paginaAtual < totalPaginas) {
        html += \`<button onclick="mudarPagina(\${paginaAtual + 1})" class="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded">Próximo</button>\`;
    }
    
    paginationDiv.innerHTML = html;
}

// Função para mudar de página
function mudarPagina(novaPagina) {
    buscarClientes(novaPagina);
}

// Função para editar cliente
function editarCliente(id) {
    window.location.href = \`/editar-cliente/\${id}\`;
}

// Função para confirmar exclusão
function confirmarExclusaoCliente(id, nome) {
    clienteParaExcluir = { id, nome };
    document.getElementById('delete-modal').classList.remove('hidden');
}

// Função para confirmar exclusão
async function confirmarExclusao() {
    if (!clienteParaExcluir) return;
    
    try {
        const response = await fetch(\`/api/clientes/\${clienteParaExcluir.id}\`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Cliente excluído com sucesso!');
            buscarClientes(paginaAtual);
        } else {
            alert('Erro ao excluir cliente');
        }
    } catch (error) {
        console.error('Erro ao excluir cliente:', error);
        alert('Erro ao conectar com o servidor');
    } finally {
        fecharModal();
    }
}

// Função para fechar modal
function fecharModal() {
    document.getElementById('delete-modal').classList.add('hidden');
    clienteParaExcluir = null;
}

// Função para buscar com timeout
let searchTimeout;
function buscarClientesComDelay() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        buscarClientes(1);
    }, 500);
}

// Event listeners
document.getElementById('search-input').addEventListener('input', buscarClientesComDelay);

// Carregar clientes ao abrir a página
buscarClientes();
</script>
</html>
  `)
})

export default app

// Página de cadastro de cliente
app.get('/cadastro-cliente', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Cliente - S&S Serviços</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
</head>
<body class="bg-gray-100 min-h-screen">
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header class="bg-white shadow-lg border-b-4 border-blue-600">
            <div class="max-w-4xl mx-auto px-4 py-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                            <i class="fas fa-tools text-white text-xl"></i>
                        </div>
                        <div>
                            <h1 class="text-2xl font-bold text-gray-800">Cadastro de Cliente</h1>
                            <p class="text-sm text-gray-600">Assistência Técnica Tintométrica</p>
                        </div>
                    </div>
                    <a href="/clientes" class="text-blue-600 hover:text-blue-800">
                        <i class="fas fa-arrow-left mr-2"></i>
                        Voltar
                    </a>
                </div>
            </div>
        </header>

        <main class="max-w-4xl mx-auto px-4 py-6">
            <form id="form-cliente" class="bg-white rounded-xl shadow-lg p-6">
                <!-- Busca CNPJ -->
                <div class="mb-8 p-6 bg-blue-50 rounded-lg">
                    <h2 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <i class="fas fa-search text-blue-600 mr-2"></i>
                        Buscar por CNPJ
                    </h2>
                    <div class="flex gap-3">
                        <input 
                            type="text" 
                            id="cnpj-input" 
                            placeholder="Digite o CNPJ (apenas números)" 
                            class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            maxlength="14"
                            pattern="[0-9]{14}"
                            required
                        />
                        <button 
                            type="button" 
                            onclick="buscarCNPJ()" 
                            class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                        >
                            <i class="fas fa-search mr-2"></i>
                            Pesquisar CNPJ
                        </button>
                    </div>
                    <div id="cnpj-loading" class="hidden mt-3 text-blue-600">
                        <i class="fas fa-spinner fa-spin mr-2"></i>
                        Buscando informações do CNPJ...
                    </div>
                    <div id="cnpj-error" class="hidden mt-3 text-red-600"></div>
                </div>

                <!-- Dados da Empresa -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">CNPJ *</label>
                        <input 
                            type="hidden" 
                            id="cnpj" 
                            name="cnpj" 
                            required
                        />
                        <input 
                            type="text" 
                            id="cnpj-display" 
                            readonly
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Razão Social *</label>
                        <input 
                            type="text" 
                            id="razao_social" 
                            name="razao_social" 
                            required
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Nome Fantasia</label>
                        <input 
                            type="text" 
                            id="nome_fantasia" 
                            name="nome_fantasia" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                        <input 
                            type="text" 
                            id="telefone" 
                            name="telefone" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">Situação Cadastral</label>
                        <input 
                            type="text" 
                            id="situacao_cadastral" 
                            name="situacao_cadastral" 
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>

                <!-- Endereço -->
                <div class="mb-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <i class="fas fa-map-marker-alt text-blue-600 mr-2"></i>
                        Endereço
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">CEP</label>
                            <input 
                                type="text" 
                                id="cep" 
                                name="cep" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Logradouro</label>
                            <input 
                                type="text" 
                                id="logradouro" 
                                name="logradouro" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Número</label>
                            <input 
                                type="text" 
                                id="numero" 
                                name="numero" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Complemento</label>
                            <input 
                                type="text" 
                                id="complemento" 
                                name="complemento" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Bairro</label>
                            <input 
                                type="text" 
                                id="bairro" 
                                name="bairro" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                            <input 
                                type="text" 
                                id="cidade" 
                                name="cidade" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">UF</label>
                            <input 
                                type="text" 
                                id="uf" 
                                name="uf" 
                                maxlength="2"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                <!-- Informações Adicionais -->
                <div class="mb-6">
                    <h3 class="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <i class="fas fa-info-circle text-blue-600 mr-2"></i>
                        Informações Adicionais
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Data de Abertura</label>
                            <input 
                                type="text" 
                                id="data_abertura" 
                                name="data_abertura" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Natureza Jurídica</label>
                            <input 
                                type="text" 
                                id="natureza_juridica" 
                                name="natureza_juridica" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div class="md:col-span-2">
                            <label class="block text-sm font-medium text-gray-700 mb-2">Atividade Principal</label>
                            <input 
                                type="text" 
                                id="atividade_principal" 
                                name="atividade_principal" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Porte</label>
                            <input 
                                type="text" 
                                id="porte" 
                                name="porte" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Capital Social</label>
                            <input 
                                type="text" 
                                id="capital_social" 
                                name="capital_social" 
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                </div>

                <!-- Botões -->
                <div class="flex gap-4">
                    <button 
                        type="submit" 
                        class="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                    >
                        <i class="fas fa-save mr-2"></i>
                        Salvar Cliente
                    </button>
                    <button 
                        type="button" 
                        onclick="limparFormulario()" 
                        class="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
                    >
                        <i class="fas fa-eraser mr-2"></i>
                        Limpar
                    </button>
                </div>
            </form>
        </main>

        <div class="h-20"></div>
    </div>

    <script>
        // Função para buscar CNPJ
        async function buscarCNPJ() {
            const cnpjInput = document.getElementById('cnpj-input');
            const cnpj = cnpjInput.value.replace(/\D/g, '');
            
            if (cnpj.length !== 14) {
                alert('Por favor, digite um CNPJ válido com 14 números');
                return;
            }

            const loadingDiv = document.getElementById('cnpj-loading');
            const errorDiv = document.getElementById('cnpj-error');
            const searchButton = document.querySelector('button[onclick="buscarCNPJ()"]');
            
            // Mostrar loading e desabilitar botão
            loadingDiv.classList.remove('hidden');
            errorDiv.classList.add('hidden');
            searchButton.disabled = true;
            
            try {
                const response = await fetch(\`/api/cnpj/\${cnpj}\`);
                const data = await response.json();
                
                if (!response.ok) {
                    throw new Error(data.error || 'Erro ao buscar CNPJ');
                }
                
                // Preencher formulário com dados do CNPJ
                document.getElementById('cnpj').value = data.cnpj;
                document.getElementById('cnpj-display').value = data.cnpj;
                document.getElementById('razao_social').value = data.razao_social || '';
                document.getElementById('nome_fantasia').value = data.nome_fantasia || '';
                document.getElementById('email').value = data.email || '';
                document.getElementById('telefone').value = data.telefone || '';
                document.getElementById('situacao_cadastral').value = data.situacao_cadastral || '';
                document.getElementById('cep').value = data.cep || '';
                document.getElementById('logradouro').value = data.logradouro || '';
                document.getElementById('numero').value = data.numero || '';
                document.getElementById('complemento').value = data.complemento || '';
                document.getElementById('bairro').value = data.bairro || '';
                document.getElementById('cidade').value = data.cidade || '';
                document.getElementById('uf').value = data.uf || '';
                document.getElementById('data_abertura').value = data.data_abertura || '';
                document.getElementById('natureza_juridica').value = data.natureza_juridica || '';
                document.getElementById('atividade_principal').value = data.atividade_principal || '';
                document.getElementById('porte').value = data.porte || '';
                document.getElementById('capital_social').value = data.capital_social ? 'R$ ' + data.capital_social.toLocaleString('pt-BR') : '';
                
            } catch (error) {
                errorDiv.textContent = error.message;
                errorDiv.classList.remove('hidden');
            } finally {
                loadingDiv.classList.add('hidden');
                searchButton.disabled = false;
            }
        }

        // Função para salvar cliente
        document.getElementById('form-cliente').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const cliente = Object.fromEntries(formData.entries());
            
            // Validar campos obrigatórios
            if (!cliente.cnpj) {
                alert('Por favor, busque um CNPJ válido antes de salvar');
                return;
            }
            
            if (!cliente.razao_social) {
                alert('Por favor, preencha a razão social');
                return;
            }
            
            // Converter capital social para número
            if (cliente.capital_social) {
                cliente.capital_social = parseFloat(cliente.capital_social.replace(/[^0-9,]/g, '').replace(',', '.'));
            }
            
            try {
                const response = await fetch('/api/clientes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(cliente)
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert('Cliente cadastrado com sucesso!');
                    window.location.href = '/clientes';
                } else if (response.status === 409) {
                    alert('Cliente já cadastrado!');
                } else {
                    alert('Erro: ' + (result.error || 'Erro ao cadastrar cliente'));
                }
            } catch (error) {
                alert('Erro ao conectar com o servidor');
            }
        });

        // Função para limpar formulário
        function limparFormulario() {
            document.getElementById('form-cliente').reset();
            document.getElementById('cnpj-input').value = '';
            document.getElementById('cnpj-error').classList.add('hidden');
        }

        // Máscara para CNPJ
        document.getElementById('cnpj-input').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 14) value = value.slice(0, 14);
            e.target.value = value;
        });
    </script>
</body>
</html>
  `)
})
app.get('/api/cnpj/:cnpj', async (c) => {
  const cnpj = c.req.param('cnpj').replace(/\D/g, '') // Remove caracteres não numéricos
  
  if (cnpj.length !== 14) {
    return c.json({ error: 'CNPJ inválido' }, 400)
  }

  try {
    // Consulta CNPJ na API pública
    const response = await fetch(`https://receitaws.com.br/v1/cnpj/${cnpj}`, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'S&S Serviços/1.0'
      }
    })

    if (!response.ok) {
      return c.json({ error: 'CNPJ não encontrado' }, 404)
    }

    const data = await response.json()
    
    if (data.status === 'ERROR') {
      return c.json({ error: data.message || 'Erro ao consultar CNPJ' }, 400)
    }

    // Formatar dados para o frontend
    const clienteData = {
      cnpj: data.cnpj,
      razao_social: data.nome || data.razao_social,
      nome_fantasia: data.fantasia || data.nome_fantasia,
      email: data.email,
      telefone: data.telefone,
      cep: data.cep,
      logradouro: data.logradouro,
      numero: data.numero,
      complemento: data.complemento,
      bairro: data.bairro,
      cidade: data.municipio || data.cidade,
      uf: data.uf,
      situacao_cadastral: data.situacao,
      data_abertura: data.abertura,
      natureza_juridica: data.natureza_juridica,
      atividade_principal: data.atividade_principal?.text || data.atividade_principal,
      porte: data.porte,
      capital_social: data.capital_social ? parseFloat(data.capital_social) : null
    }

    return c.json(clienteData)
  } catch (error) {
    console.error('Erro ao consultar CNPJ:', error)
    return c.json({ error: 'Erro ao consultar CNPJ' }, 500)
  }
})

// API para listar clientes
app.get('/api/clientes', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM clientes ORDER BY created_at DESC').all()
  return c.json(results)
})

// API para listar clientes com paginação
app.get('/api/clientes/list', async (c) => {
  const page = parseInt(c.req.query('page') || '1')
  const limit = parseInt(c.req.query('limit') || '10')
  const offset = (page - 1) * limit
  const search = c.req.query('search') || ''
  
  let query = 'SELECT * FROM clientes'
  let countQuery = 'SELECT COUNT(*) as total FROM clientes'
  let params = []
  
  if (search) {
    query += ' WHERE razao_social LIKE ? OR cnpj LIKE ? OR nome_fantasia LIKE ?'
    countQuery += ' WHERE razao_social LIKE ? OR cnpj LIKE ? OR nome_fantasia LIKE ?'
    const searchParam = `%${search}%`
    params = [searchParam, searchParam, searchParam]
  }
  
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
  params.push(limit, offset)
  
  const [clients, count] = await Promise.all([
    c.env.DB.prepare(query).bind(...params).all(),
    c.env.DB.prepare(countQuery).bind(...params.slice(0, -2)).first()
  ])
  
  return c.json({
    clientes: clients.results,
    total: count.total,
    page,
    totalPages: Math.ceil(count.total / limit)
  })
})

// API para buscar cliente por ID
app.get('/api/clientes/:id', async (c) => {
  const id = c.req.param('id')
  const { results } = await c.env.DB.prepare('SELECT * FROM clientes WHERE id = ?').bind(id).all()
  
  if (results.length === 0) {
    return c.json({ error: 'Cliente não encontrado' }, 404)
  }
  
  return c.json(results[0])
})

// API para criar cliente
app.post('/api/clientes', async (c) => {
  try {
    const cliente = await c.req.json()
    console.log('Dados recebidos:', cliente)
    
    // Validar CNPJ
    if (!cliente.cnpj || cliente.cnpj.replace(/\D/g, '').length !== 14) {
      return c.json({ error: 'CNPJ inválido' }, 400)
    }
    
    // Verificar se CNPJ já existe
    const existingClient = await c.env.DB.prepare('SELECT id FROM clientes WHERE cnpj = ?').bind(cliente.cnpj).first()
    if (existingClient) {
      return c.json({ error: 'Cliente já cadastrado' }, 409)
    }
    
    const result = await c.env.DB.prepare(`
      INSERT INTO clientes (
        cnpj, razao_social, nome_fantasia, email, telefone, cep, logradouro, 
        numero, complemento, bairro, cidade, uf, situacao_cadastral, 
        data_abertura, natureza_juridica, atividade_principal, porte, capital_social
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      cliente.cnpj,
      cliente.razao_social || cliente.nome_fantasia || 'RAZÃO SOCIAL NÃO INFORMADA',
      cliente.nome_fantasia || null,
      cliente.email || null,
      cliente.telefone || null,
      cliente.cep || null,
      cliente.logradouro || null,
      cliente.numero || null,
      cliente.complemento || null,
      cliente.bairro || null,
      cliente.cidade || null,
      cliente.uf || null,
      cliente.situacao_cadastral || null,
      cliente.data_abertura || null,
      cliente.natureza_juridica || null,
      cliente.atividade_principal || null,
      cliente.porte || null,
      cliente.capital_social || null
    ).run()

    return c.json({ 
      success: true, 
      id: result.meta.last_row_id,
      message: 'Cliente cadastrado com sucesso'
    })
  } catch (error) {
    console.error('Erro detalhado ao criar cliente:', error)
    return c.json({ error: 'Erro ao cadastrar cliente: ' + error.message }, 500)
  }
})

// API para atualizar cliente
app.put('/api/clientes/:id', async (c) => {
  const id = c.req.param('id')
  const cliente = await c.req.json()
  
  try {
    await c.env.DB.prepare(`
      UPDATE clientes SET
        razao_social = ?, nome_fantasia = ?, email = ?, telefone = ?, 
        cep = ?, logradouro = ?, numero = ?, complemento = ?, 
        bairro = ?, cidade = ?, uf = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(
      cliente.razao_social,
      cliente.nome_fantasia,
      cliente.email,
      cliente.telefone,
      cliente.cep,
      cliente.logradouro,
      cliente.numero,
      cliente.complemento,
      cliente.bairro,
      cliente.cidade,
      cliente.uf,
      id
    ).run()

    return c.json({ success: true, message: 'Cliente atualizado com sucesso' })
  } catch (error) {
    console.error('Erro ao atualizar cliente:', error)
    return c.json({ error: 'Erro ao atualizar cliente' }, 500)
  }
})

// API para deletar cliente
app.delete('/api/clientes/:id', async (c) => {
  const id = c.req.param('id')
  
  try {
    await c.env.DB.prepare('DELETE FROM clientes WHERE id = ?').bind(id).run()
    return c.json({ success: true, message: 'Cliente excluído com sucesso' })
  } catch (error) {
    console.error('Erro ao deletar cliente:', error)
    return c.json({ error: 'Erro ao excluir cliente' }, 500)
  }
})