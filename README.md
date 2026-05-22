# KeyControl-Project
projeto passado pelo senai no curso de desenvolvimento de sistema
✅ COMPLETE CHECKLIST — KEYCONTROL WEB
🔐 AUTHENTICATION
Login System

✔ Administrator login
✔ Standard user login
✔ Persistent session
✔ Functional logout
✔ Permission control
✔ Session stored in localStorage

👤 ACCESS CONTROL
Standard User

✔ Register key withdrawal
✔ Return key
✔ View records

❌ Cannot edit
❌ Cannot delete
❌ Cannot generate PDF

👨‍💼 ADMINISTRATOR

✔ Register key withdrawal
✔ Return key
✔ Edit records
✔ Delete records
✔ Generate PDF reports

🏢 DEPARTMENT AND ROOM CONTROL

✔ Department registration
✔ Rooms linked to departments
✔ Room conflict prevention
✔ Prevents simultaneous use of the same room

🔑 KEY MANAGEMENT

✔ Key withdrawal records
✔ Key return records
✔ Status tracking:

In use
Available

✔ Automatic table updates
✔ Real-time dashboard updates

🔒 TOKEN SYSTEM

✔ Automatically generated token
✔ Token display modal
✔ Token validation during return
✔ Security against unauthorized returns

🪟 MODALS

✔ Edit modal
✔ Token modal
✔ Return modal
✔ Dynamic open/close behavior

📊 DASHBOARD

✔ Total records
✔ Total keys in use
✔ Total available keys

🖱 AVAILABLE KEYS TOOLTIP

✔ Hover tooltip on available keys card
✔ Dynamic list of available keys
✔ Automatic updates

🌙 DARK MODE

✔ Functional dark mode
✔ Functional light mode
✔ Theme persistence
✔ Hamburger menu support
✔ Dynamic theme text

🍔 HAMBURGER MENU

✔ Dropdown menu
✔ Logout option
✔ Dark mode option
✔ Responsive behavior

📱 RESPONSIVENESS

✔ Responsive layout
✔ Responsive table
✔ Responsive section
✔ Responsive header
✔ Mobile-friendly interface

📄 PDF

✔ PDF report generation
✔ Tabulated PDF layout
✔ Report date
✔ Report generation time
✔ Key status information
✔ Professionally formatted table

⏰ SHIFT CONTROL

✔ Shift validation
✔ Invalid shift blocking
✔ Automatic time identification
✔ Blocking outside operational hours

🕒 AUTOMATIC CLOSING

✔ Automatic time verification
✔ Automatic record cleanup
✔ Only clears records after all keys are returned
✔ Protection against record loss

🧠 IMPLEMENTED BUSINESS RULES

✔ Prevents withdrawal of keys already in use
✔ Prevents returns without a valid token
✔ Prevents invalid shift selection
✔ Prevents records outside operating hours
✔ Does not clear records while keys are still in use
✔ Prevents standard users from editing records

📂 PROJECT STRUCTURE
HTML
File	Responsibility
index.html	Main structure
CSS
File	Responsibility
global.css	Global styles
modal.css	Modal styles
responsive.css	Responsiveness
JAVASCRIPT
File	Responsibility
app.js	Main system
auth.js	Authentication
storage.js	LocalStorage
modal.js	Modal control
data.js	Departments and rooms
📚 TECHNICAL DOCUMENTATION
📌 Project Name

KeyControl WEB

📌 Objective

Web system developed for:

✔ Key withdrawal control
✔ Operational monitoring
✔ Usage auditing
✔ Return security

📌 Main Features
User management
Permission control
Withdrawal/return registration
Token security
PDF report generation
Operational dashboard
Dark mode
Responsiveness
📌 Technologies Used
Technology	Usage
HTML5	Structure
CSS3	Styling
JavaScript ES6	Logic
LocalStorage	Persistence
jsPDF	PDF generation
AutoTable	PDF tables
📌 Architecture

The system uses:

Modular Frontend Architecture

Based on:

Separation of responsibilities
ES6 modules
DOM manipulation
Local persistence
📌 Persistence

All data is stored in:

localStorage
📌 Security

✔ Permission control
✔ Token validation
✔ User restrictions
✔ Session control

📌 Operational Flow
Withdrawal
User registers key withdrawal
System generates token
Key status becomes “In Use”
Return
User clicks return
Modal requests token
System validates token
Key becomes available again
📌 Daily Closing

At the configured time:

The system checks key returns
Automatically removes records
Keeps pending records if keys are still in use
🚀 PROFESSIONAL NEXT STEPS

The system is now ready to evolve into:

BACKEND

✔ Node.js
✔ Express
✔ REST API

DATABASE

✔ MySQL
✔ PostgreSQL
✔ MongoDB

REAL AUTHENTICATION

✔ JWT
✔ bcrypt
✔ Real sessions

DEPLOYMENT

✔ Vercel
✔ Netlify
✔ Railway

FUTURE FEATURES

✔ Permanent history
✔ Audit logs
✔ Advanced dashboard
✔ QR Code integration
✔ Excel export
✔ Multi-company support
✔ Notifications
✔ WhatsApp integration
✔ Digital signature

CURRENT PROJECT LEVEL

Currently, KeyControl WEB has reached the level of:

Corporate Frontend Operational System

TRADUÇÃO EM PORTUGUES:

✅ CHECKLIST COMPLETO — KEYCONTROL WEB
🔐 AUTENTICAÇÃO
Sistema de Login

✔ Login administrativo
✔ Login usuário comum
✔ Sessão persistente
✔ Logout funcional
✔ Controle de permissões
✔ Sessão salva no localStorage

👤 CONTROLE DE ACESSO
Usuário comum

✔ Registrar chave
✔ Devolver chave
✔ Visualizar registros

❌ Não pode editar
❌ Não pode excluir
❌ Não pode gerar PDF

👨‍💼 Administrador

✔ Registrar chave
✔ Devolver chave
✔ Editar registros
✔ Excluir registros
✔ Gerar PDF

🏢 CONTROLE DE SETORES E SALAS

✔ Cadastro por setores
✔ Salas vinculadas ao setor
✔ Prevenção de conflito de sala
✔ Não permite mesma sala em uso simultaneamente

🔑 CONTROLE DE CHAVES

✔ Registro de retirada
✔ Registro de devolução
✔ Status:

Em uso
Disponível

✔ Atualização automática da tabela
✔ Dashboard atualizado em tempo real

🔒 SISTEMA DE TOKEN

✔ Token gerado automaticamente
✔ Modal de exibição do token
✔ Validação do token na devolução
✔ Segurança contra devolução indevida

🪟 MODAIS

✔ Modal de edição
✔ Modal de token
✔ Modal de devolução
✔ Abertura/fechamento dinâmico

📊 DASHBOARD

✔ Total de registros
✔ Total de chaves em uso
✔ Total de chaves disponíveis

🖱 TOOLTIP DE CHAVES DISPONÍVEIS

✔ Hover no card de disponíveis
✔ Lista dinâmica de chaves livres
✔ Atualização automática

🌙 DARK MODE

✔ Dark mode funcional
✔ Light mode funcional
✔ Persistência do tema
✔ Menu hambúrguer
✔ Texto dinâmico do tema

🍔 MENU HAMBÚRGUER

✔ Dropdown menu
✔ Logout
✔ Dark mode
✔ Responsivo

📱 RESPONSIVIDADE

✔ Layout responsivo
✔ Table responsiva
✔ Section responsiva
✔ Header responsivo
✔ Mobile friendly

📄 PDF

✔ Geração de relatório PDF
✔ PDF tabulado
✔ Data do relatório
✔ Hora do relatório
✔ Status das chaves
✔ Tabela formatada profissionalmente

⏰ CONTROLE DE TURNOS

✔ Validação de turno
✔ Bloqueio de turno incorreto
✔ Identificação automática do horário
✔ Bloqueio fora do horário operacional

🕒 FECHAMENTO AUTOMÁTICO

✔ Verificação automática de horário
✔ Limpeza automática de registros
✔ Só limpa se todas as chaves foram devolvidas
✔ Proteção contra perda de registros

🧠 REGRAS DE NEGÓCIO IMPLEMENTADAS

✔ Não permite retirar chave já em uso
✔ Não permite devolução sem token
✔ Não permite turno incorreto
✔ Não permite registros fora do horário
✔ Não limpa registros com chave em uso
✔ Não permite usuários comuns editarem registros

📂 ESTRUTURA DO PROJETO
HTML
Arquivo	Responsabilidade
index.html	Estrutura principal
CSS
Arquivo	Responsabilidade
global.css	Estilos gerais
modal.css	Modais
responsive.css	Responsividade
JAVASCRIPT
Arquivo	Responsabilidade
app.js	Sistema principal
auth.js	Autenticação
storage.js	LocalStorage
modal.js	Controle de modais
data.js	Setores e salas
📚 DOCUMENTAÇÃO TÉCNICA
📌 Nome do Projeto
KeyControl WEB
📌 Objetivo

Sistema web desenvolvido para:
✔ controle de retirada de chaves
✔ monitoramento operacional
✔ auditoria de utilização
✔ segurança de devolução

📌 Funcionalidades principais
Controle de usuários
Controle de permissões
Registro de retirada/devolução
Segurança por token
Geração de relatórios PDF
Dashboard operacional
Dark mode
Responsividade
📌 Tecnologias utilizadas
Tecnologia	Uso
HTML5	Estrutura
CSS3	Estilização
JavaScript ES6	Lógica
LocalStorage	Persistência
jsPDF	PDF
AutoTable	Tabelas PDF
📌 Arquitetura

O sistema utiliza:

Arquitetura Frontend Modular

Baseada em:

separação de responsabilidades
módulos ES6
manipulação de DOM
persistência local
📌 Persistência

Todos os dados são armazenados em:

localStorage
📌 Segurança

✔ Controle de permissões
✔ Validação de token
✔ Restrições por usuário
✔ Controle de sessão

📌 Fluxo Operacional
Retirada
Usuário registra chave
Sistema gera token
Chave fica "Em uso"
Devolução
Usuário clica devolver
Modal solicita token
Sistema valida token
Chave volta para disponível
📌 Fechamento Diário

No horário configurado:

sistema verifica devoluções
remove registros automaticamente
mantém registros pendentes caso existam chaves em uso
🚀 PRÓXIMOS PASSOS PROFISSIONAIS

Agora seu sistema já está pronto para evoluir para:

BACKEND

✔ Node.js
✔ Express
✔ API REST

BANCO DE DADOS

✔ MySQL
✔ PostgreSQL
✔ MongoDB

AUTENTICAÇÃO REAL

✔ JWT
✔ bcrypt
✔ sessões reais

DEPLOY

✔ Vercel
✔ Netlify
✔ Railway

FUNCIONALIDADES FUTURAS

✔ Histórico permanente
✔ Logs de auditoria
✔ Dashboard avançado
✔ QR Code
✔ Exportação Excel
✔ Multiempresa
✔ Notificações
✔ Integração WhatsApp
✔ Assinatura digital

NÍVEL ATUAL DO PROJETO

Atualmente o KeyControl WEB já está em nível:

Sistema Operacional Corporativo Frontend
