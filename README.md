# 🎫 SupportTicketAPI

Uma API para gerenciamento de tickets de suporte técnico

## 📖 Sobre o Projeto

Esse projeto foi desenvolvido para praticar fundamentos do Node na criação de APIs, pondo em prática aquilo que aprendi durante o módulo Fundamentos do Node.js do curso Full-Stack da Rocketseat

### Principais Funcionalidades:
- Criação de tickets
- Listagem com filtros baseado no status
- Atualização de tickets
- Resolução de tickets
- Remoção de tickets

### O que aprendi:
- Criação de um servidor HTTP com Node.js nativo
- Implementação de rotas e separação de responsabilidades
- Persistência de dados em arquivos (JSON) simulando um banco de dados
- Criação de Middlewares para interceptação e tratamento de requisições

## 🚀 Como Executar

### 1. Clonar Repositório
```bash
git clone https://github.com/Matheus-AlvesCS/SupportTicketAPI.git
```
### 2. Instale as dependências
```bash
npm install
```
### 3. Rode o projeto
```bash
npm run dev
```
### 4. Endpoints
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/tickets` | Lista todos os tickets (pode ser usado com status=clsoed ou status=open em query params) |
| `POST` | `/tickets` | Cria um novo ticket (precisa ser informado equipment, description e user_name em formato JSON) |
| `PUT` | `/tickets/:id` | Atualiza um ticket específico (não é possível alterar user_name, apenas equipment e description) |
| `PATCH` | `/tickets/:id/close` | Fecha um ticket (precisa ser informado solution em formato JSON) |
| `DELETE`| `/tickets/:id` | Deleta um ticket específico |
