# Jornada do Esforço: Seu Guia Interativo

Este é um aplicativo web interativo e personalizado, desenvolvido para ajudar Tiago a compreender e lidar com a "teoria do ódio ao esforço", baseando-se em um conteúdo exclusivo de 13 capítulos.

**Status:** Em desenvolvimento ativo.

## Funcionalidades Principais

- **Leitor de Ebook Interativo:** Navegação por capítulos com conteúdo detalhado.
- **Questionário de Autoavaliação:** Formulário interativo para identificar padrões pessoais de resistência ao esforço.
- **Mapeador de Pensamentos:** Ferramenta visual para associar pensamentos automáticos a estratégias de combate.
- **Folha de Resposta Imediata:** Tabela de consulta rápida para situações de baixa motivação.
- **Diário de Vitórias:** Ferramenta para registrar pequenas conquistas e reforçar associações positivas, com persistência de dados local.
- **Analista Virtual (IA):** Um chatbot que responde a perguntas sobre o conteúdo do guia, buscando informações relevantes nos capítulos.

## Tecnologias Utilizadas

- **Frontend:** Next.js (React)
- **Estilização:** CSS Global (Dark Mode com princípios de UX/UI 2025)
- **Persistência Local:** `localStorage` para o Diário de Vitórias.

## Como Rodar o Projeto Localmente

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/SeuUsuario/NomeDoSeuRepositorio.git # Substitua pela URL do seu repositório
    cd Jornada-do-Esforco
    ```
2.  **Instale as dependências:**
    ```bash
    npm install
    ```
3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    O aplicativo estará disponível em `http://localhost:3000`.

## Estrutura do Projeto

```
Jornada do Esforco/
├── components/             # Componentes React reutilizáveis (Questionario, Mapeador, Diario, etc.)
├── content/                # Arquivos Markdown com o conteúdo dos capítulos
├── pages/                  # Páginas da aplicação (incluindo a API do chat)
│   ├── api/                # Endpoints da API (chat.js)
│   ├── _app.js             # Configuração global da aplicação
│   └── index.js            # Página principal
├── public/                 # Arquivos estáticos (imagens, favicon)
└── styles/                 # Estilos globais (globals.css)
```

## Contribuição

Sinta-se à vontade para explorar, sugerir melhorias ou contribuir com o projeto.

## Licença

Este projeto está licenciado sob a licença MIT. (Exemplo, você pode escolher outra)