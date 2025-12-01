## 📦 Controle de Estoque Pessoal (Mobile App)
Este é um projeto de aplicativo mobile nativo (Android/iOS) desenvolvido com React Native (utilizando o framework Expo) para gerenciar o inventário e o estoque de produtos de um único usuário.

O foco principal do projeto é a demonstração de um CRUD (Create, Read, Update, Delete) completo, autenticação de usuário e manipulação de dados em tempo real.

## 📁 Estrutura do Projeto

    
    controle_estoque/
    ├── .expo/ (Arquivos de cache e configuração do Expo)
    ├── Android/ (Arquivos nativos Android)
    ├── assets/ (Imagens, fontes, etc.)
    ├── node_modules/ (Dependências instaladas)
    ├── src/
    │   ├── database/
    │   │   ├── database.js
    │   │   └── init.sql
    │   └── screens/
    │       ├── assets/ (Provavelmente não usado, pode ser ignorado)
    │       ├── CadastroProdutoScreen.js
    │       ├── CadastroScreen.js
    │       ├── HomeScreen.js
    │       ├── LoginScreen.js
    │       ├── ProdutosScreen.js
    │       └── RelatoriosScreen.js
    ├── .gitignore
    ├── App.js
    ├── app.json
    ├── index.js
    ├── package-lock.json
    ├── package.json
    └── README.md
    

## ✨ Principais Funcionalidades
- Autenticação Segura: Cadastro e Login de usuários individuais.

- CRUD de Produtos: Gerenciamento completo da lista de produtos (nome, quantidade e preço) com vinculação ao usuário logado.

- Armazenamento Local: Utiliza o SQLite para persistência de dados local, garantindo que as informações do estoque sejam mantidas mesmo offline.

- Relatórios Financeiros: Geração de cálculos de estoque, incluindo o Valor Total do Inventário e a Soma Total de Unidades.

- Navegação Nativa: Uso do React Navigation para transição fluida entre as telas.

## 🚀 Tecnologias Utilizadas
- Framework: React Native (com Expo)

- Linguagem: JavaScript ES6+

- Banco de Dados: Expo-SQLite (Armazenamento Local)

- Navegação: React Navigation
