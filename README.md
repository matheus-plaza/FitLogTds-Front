# FitLog - Frontend

## Sobre o Projeto

O **FitLog** é uma aplicação web moderna para gerenciamento de treinos e acompanhamento de progresso físico. Este repositório contém o **frontend** da aplicação, desenvolvido com Angular 18 e standalone components.

O FitLog permite que usuários registrem seus exercícios, criem rotinas de treino personalizadas, acompanhem o histórico de sessões e monitorem seu progresso através de um dashboard intuitivo com estatísticas e gráficos.

## Tecnologias Utilizadas

- **Angular 18** - Framework principal
- **TypeScript** - Linguagem de programação
- **RxJS** - Gerenciamento de estados e operações assíncronas
- **SCSS** - Estilização com pré-processador CSS
- **Standalone Components** - Arquitetura moderna do Angular
- **JWT** - Autenticação e autorização

## Funcionalidades

### Autenticação
- Login e registro de usuários
- Autenticação via JWT
- Guard de rotas protegidas
- Interceptor HTTP para token automático

### Gerenciamento de Exercícios
- Catálogo completo de exercícios
- Organização por grupos musculares
- Indicadores visuais por cores
- Busca e filtros
- CRUD completo (Criar, Ler, Atualizar, Deletar)

### Rotinas de Treino
- Criação de rotinas personalizadas
- Associação de exercícios às rotinas
- Visualização de distribuição de treinos
- Edição e exclusão de rotinas

### Sessões de Treino
- Registro de treinos realizados
- Controle de séries, repetições e peso
- Histórico completo de sessões
- Cálculo automático de volume total

### Dashboard
- Estatísticas dos últimos 30 dias
- Total de treinos realizados
- Volume total levantado
- Distribuição de rotinas
- Progresso individual por exercício
- Recordes pessoais

## Arquitetura

O projeto segue uma arquitetura modular e organizada:

```
src/app/
├── core/                    # Módulos essenciais
│   ├── guards/             # Proteção de rotas
│   ├── interceptors/       # Interceptadores HTTP
│   ├── models/             # Interfaces e tipos
│   ├── services/           # Serviços de negócio
│   └── utils/              # Utilitários
│
└── features/               # Funcionalidades
    ├── auth/              # Autenticação
    ├── dashboard/         # Dashboard
    ├── exercises/         # Exercícios
    ├── routines/          # Rotinas
    └── sessions/          # Sessões de treino
```

## Design

- **Interface moderna e responsiva**
- **Gradientes e animações suaves**
- **Sistema de cores por grupo muscular**
- **Cards interativos com hover effects**
- **Loading states e feedback visual**
- **Design profissional e clean**

## Backend

Este é apenas o **frontend** da aplicação. Para o funcionamento completo, é necessário ter o **backend** rodando.

**Repositório do Backend:** [https://github.com/matheus-plaza/FitLogTds](https://github.com/matheus-plaza/FitLogTds)

O backend deve fornecer as seguintes APIs:
- `/api/auth/login` - Autenticação
- `/api/auth/register` - Registro de usuários
- `/api/exercises` - CRUD de exercícios
- `/api/routines` - CRUD de rotinas
- `/api/sessions` - CRUD de sessões
- `/api/dashboard` - Estatísticas do dashboard

##  Scripts Disponíveis

```bash
# Desenvolvimento
ng serve

# Build de produção
ng build

# Testes
ng test

# Linting
ng lint
```

## Segurança

- Autenticação via JWT
- Tokens armazenados em localStorage
- Rotas protegidas com guards
- Interceptor automático para requisições
- Tratamento de erros e expiração de token

## Autor

**Matheus Plaza** - [github.com/matheus-plaza](https://github.com/matheus-plaza)

---

**FitLog** - Seu companheiro de treino digital
