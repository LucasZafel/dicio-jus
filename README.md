# DicioJus - Dicionário Jurídico Interativo ⚖️

Bem-vindo ao DicioJus! Este é um dicionário jurídico interativo criado para desmistificar o "juridiquês". O projeto oferece uma interface limpa e responsiva para consultar de forma rápida e fácil os termos mais comuns do mundo do Direito.

Este projeto foi desenvolvido como parte da **Imersão Dev da Alura + Google**.

## ✨ Funcionalidades

*   **Listagem de Termos:** Exibe todos os termos jurídicos presentes na base de dados.
*   **Busca Dinâmica:** Filtre os termos em tempo real, tanto pelo nome quanto pela definição.
*   **Links Externos:** Acesse fontes confiáveis para aprofundar seus conhecimentos com o link "Saiba mais".
*   **Design Responsivo:** Acesse o dicionário de qualquer dispositivo, seja desktop, tablet ou celular.
*   **Interface Moderna:** Animações sutis e um layout intuitivo para uma melhor experiência de usuário.

## 🚀 Como Utilizar

Como este é um projeto front-end puro, você pode simplesmente baixá-lo e abrir o arquivo `index.html` diretamente no seu navegador.

Para uma melhor experiência e para garantir que o carregamento dos dados do `data.json` funcione corretamente (evitando problemas de CORS), é recomendado usar um servidor local. Uma maneira fácil de fazer isso é usando a extensão **Live Server** no Visual Studio Code.

1.  Clone ou baixe este repositório.
2.  Abra a pasta do projeto no VS Code.
3.  Com a extensão Live Server instalada, clique com o botão direito no arquivo `index.html` e selecione "Open with Live Server".

## 📂 Estrutura do Projeto

O projeto é composto por quatro arquivos principais, cada um com uma responsabilidade clara:

### 📄 `index.html`
É o esqueleto da nossa página. Ele define toda a estrutura semântica do conteúdo, como o cabeçalho, a área de busca, o contêiner onde os termos são exibidos e o rodapé. Também é responsável por importar as fontes, os ícones (Font Awesome) e os arquivos CSS e JavaScript.

### 🎨 `style.css`
Este arquivo é o estilista do projeto. Ele cuida de toda a aparência visual da aplicação, incluindo:
*   Cores, fontes e espaçamentos.
*   O layout responsivo em grid que se adapta a diferentes tamanhos de tela.
*   As animações dos cards e as transições suaves dos botões e links.
*   O posicionamento dos elementos fixos, como os links sociais e o botão "Voltar ao Topo".

### ⚙️ `script.js`
O cérebro da aplicação! Este arquivo contém toda a lógica e interatividade do dicionário:
*   **Carregamento Assíncrono:** Busca e carrega os termos do arquivo `data.json` sem travar a página.
*   **Renderização Dinâmica:** Cria e insere os cards de cada termo jurídico no HTML.
*   **Mecanismo de Busca:** Filtra os termos com base no que o usuário digita no campo de pesquisa.
*   **Manipulação de Eventos:** Gerencia todas as ações do usuário, como cliques nos botões e a rolagem da página para exibir o botão "Voltar ao Topo".

### 📚 `data.json`
Funciona como nosso banco de dados. É um arquivo de texto simples em formato JSON que armazena a lista de termos jurídicos. Cada item possui um `term` (o nome), uma `definition` (a explicação) e um `link` opcional para mais informações. Manter os dados separados torna o projeto mais organizado e fácil de atualizar.

---

Feito com ❤️ por **Lucas Zafel**.
