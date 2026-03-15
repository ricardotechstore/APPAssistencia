# S&S Serviços - App de Assistência Técnica Tintométrica

## 📱 Descrição do Projeto

Aplicativo Progressive Web App (PWA) desenvolvido para a **S&S Serviços**, especializada em assistência técnica de sistemas tintométricos. O app foi projetado para funcionar perfeitamente em iPhones e dispositivos móveis, oferecendo uma experiência de usuário moderna e intuitiva.

## 🎯 Objetivo

Facilitar o gerenciamento de assistências técnicas, cadastro de clientes e ordens de serviço para técnicos que trabalham com sistemas tintométricos em campo.

## ✨ Funcionalidades Implementadas

### Layout Moderno Mobile-First
- **Interface adaptativa** otimizada para iPhone
- **Design clean e profissional** com cores da marca
- **Navegação intuitiva** por gestos e botões
- **Animações suaves** e transições modernas

### Dashboard Principal
- **Cards de status** mostrando chamados do dia
- **Indicadores visuais** de serviços concluídos e pendentes
- **Ações rápidas** para funcionalidades principais
- **Feed de atividades** recentes
- **Status de conexão** (online/offline)

### Funcionalidades PWA
- **Instalação como app** nativo no iPhone
- **Funcionamento offline** com cache de dados
- **Service Worker** para performance otimizada
- **Manifest.json** para configuração de ícones e tema
- **Suporte a notificações** (pronto para implementação)

### Interface iOS Otimizada
- **Instruções de instalação** específicas para iPhone
- **Ajustes de safe area** para iPhone X e modelos recentes
- **Integração com toque 3D Touch** (onde disponível)
- **Animações nativas do iOS**

## 🚀 Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Framework**: Hono (Edge Runtime)
- **Deploy**: Cloudflare Pages
- **Estilos**: Tailwind CSS
- **Ícones**: Font Awesome
- **PWA**: Service Worker, Web App Manifest

## 📊 URLs do Projeto

- ** Produção**: `https://8080-igy7daswspmlqo6m5ovyg-a402f90a.sandbox.novita.ai` (servidor rodando)
- ** Desenvolvimento**: `http://localhost:8080`
- ** Repositório**: GitHub (configurar após setup)

## 🏗️ Estrutura do Projeto

```
webapp/
├── public/                    # Arquivos estáticos
│   ├── manifest.json         # Configuração PWA
│   ├── sw.js                # Service Worker
│   ├── index.html           # HTML base
│   └── static/              # Assets estáticos
│       ├── app.js           # JavaScript do app
│       ├── style.css        # Estilos principais
│       └── ios-styles.css   # Estilos específicos iOS
├── migrations/              # Migrações do banco de dados
│   └── 0001_initial_schema.sql # Schema do banco D1
├── src/                     # Código fonte
│   └── index.tsx           # Aplicação Hono principal
├── wrangler.jsonc          # Configuração Cloudflare
├── package.json            # Dependências e scripts
├── ecosystem.config.cjs    # Configuração PM2
└── vite.config.ts        # Configuração Vite
```

## 💾 Modelos de Dados

### Cliente ✅
- **Dados principais**: CNPJ, Razão Social, Nome Fantasia
- **Contatos**: Email, Telefone
- **Endereço completo**: CEP, Logradouro, Número, Complemento, Bairro, Cidade, UF
- **Dados empresariais**: Situação Cadastral, Data de Abertura, Natureza Jurídica
- **Atividades**: Atividade Principal, Porte, Capital Social
- **Controle**: Data de criação e atualização

### Equipamentos
- Modelo e fabricante
- Número de série
- Localização no cliente
- Histórico de manutenções
- Próxima manutenção programada

### Ordem de Serviço
- Número da OS
- Cliente vinculado
- Descrição do problema
- Status (aberta, em andamento, concluída)
- Data de abertura e conclusão
- Técnico responsável

## 📱 Como Instalar no iPhone

1. **Abrir o app no Safari** (navegador padrão)
2. **Toque no botão Compartilhar** (ícone de quadrado com seta)
3. **Role para baixo e toque em "Adicionar à Tela de Início"**
4. **Toque em "Adicionar"** na tela de confirmação
5. **O app será instalado** como um ícone nativo na tela inicial

## 🔧 Configurações de Desenvolvimento

### Instalação Local
```bash
# Clonar repositório
git clone [url-do-repositorio]
cd ss-servicos-app

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

### Build e Deploy
```bash
# Build para produção
npm run build

# Deploy para Cloudflare Pages
npm run deploy
```

## 🎨 Personalização da Marca

### Cores Principais
- **Primária**: `#1e40af` (Azul profissional)
- **Secundária**: `#f59e0b` (Laranja/dourado)
- **Sucesso**: `#10b981` (Verde)
- **Aviso**: `#f59e0b` (Laranja)
- **Perigo**: `#ef4444` (Vermelho)

### Logotipo e Ícones
- Ícone principal: 192x192px e 512x512px
- Formatos: PNG com transparência
- Tema: Ferramentas + tecnologia + cores corporativas

## 📋 Próximas Funcionalidades (Fase 2)

### Módulo de Cadastro de Clientes ✅
- ✅ Formulário completo de cadastro
- ✅ Validação de CPF/CNPJ
- ✅ Busca automática de CNPJ via API
- ✅ Preenchimento automático de dados da empresa
- ✅ Geolocalização automática
- ✅ Upload de fotos do local
- ✅ Assinatura digital
- ✅ Cadastro em banco de dados Cloudflare D1
- ✅ Edição e exclusão de clientes
- ✅ Listagem com paginação e busca
- ✅ Interface responsiva para iPhone

### Gestão de Ordens de Serviço
- [ ] Criação e edição de OS
- [ ] Checklist de serviços
- [ ] Anexos e fotos
- [ ] Status em tempo real
- [ ] Notificações push

### Recursos Avançados
- [ ] Sincronização offline completa
- [ ] Relatórios e análises
- [ ] Integração com sistemas ERP
- [ ] Backup automático
- [ ] Multi-idioma

## 📞 Suporte

Para dúvidas e suporte técnico:
- **Email**: suporte@ssservicos.com.br
- **Telefone**: (11) 9999-9999
- **WhatsApp**: (11) 99999-9999

## 📄 Licença

Este projeto é propriedade exclusiva da S&S Serviços e está protegido por direitos autorais.

---

**Última atualização**: Março 2026  
**Versão**: 2.0.0  
**Status**: ✅ Ativo - Módulo de Cadastro de Clientes Concluído