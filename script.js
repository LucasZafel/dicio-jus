// Aguarda o conteúdo do DOM ser totalmente carregado antes de executar o script
document.addEventListener('DOMContentLoaded', () => {

    // Elementos do DOM
    const dictionaryContainer = document.getElementById('dictionary-container');
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton'); // Elemento do botão de busca
    const backToTopBtn = document.getElementById('backToTopBtn');
    let termsData = []; // Array para armazenar os dados do JSON

    // --- FUNÇÃO PARA CARREGAR OS DADOS DO JSON ---
    // Utiliza a API Fetch para buscar o arquivo data.json de forma assíncrona.
    const loadDictionaryData = async () => {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`Erro na rede: ${response.statusText}`);
            }
            termsData = await response.json();
            displayTerms(termsData); // Exibe todos os termos inicialmente
        } catch (error) {
            console.error('Falha ao carregar os dados do dicionário:', error);
            dictionaryContainer.innerHTML = '<p style="color: red;">Não foi possível carregar os termos. Tente novamente mais tarde.</p>';
        }
    };

    // --- FUNÇÃO PARA EXIBIR OS TERMOS NA PÁGINA ---
    // Recebe um array de termos e cria os elementos HTML correspondentes.
    const displayTerms = (terms) => {
        dictionaryContainer.innerHTML = ''; // Limpa o container antes de adicionar novos termos

        if (terms.length === 0) {
            dictionaryContainer.innerHTML = '<p>Nenhum termo encontrado.</p>';
            return;
        }

        terms.forEach((item, index) => {
            // Cria o card para cada termo
            const termCard = document.createElement('div');
            termCard.className = 'term-card';
            // Adiciona um delay na animação para cada card, criando um efeito cascata
            termCard.style.animationDelay = `${index * 0.1}s`;

            // Cria o título do termo
            const termTitle = document.createElement('h2');
            termTitle.textContent = item.term;

            // Cria a definição do termo
            const termDefinition = document.createElement('p');
            termDefinition.textContent = item.definition;

            // Adiciona título e definição ao card            
            termCard.appendChild(termTitle);
            termCard.appendChild(termDefinition);

            // Cria e adiciona o link "Saiba mais" se ele existir no JSON
            if (item.link) {
                const learnMoreLink = document.createElement('a');
                learnMoreLink.href = item.link;                
                learnMoreLink.target = '_blank'; // Abre o link em uma nova aba
                learnMoreLink.className = 'learn-more-link';

                // Adiciona o texto e o ícone ao link
                const linkText = document.createTextNode('Saiba mais ');
                const icon = document.createElement('i');
                icon.className = 'fas fa-arrow-up-right-from-square';
                learnMoreLink.appendChild(linkText);
                learnMoreLink.appendChild(icon);

                termCard.appendChild(learnMoreLink);
            }

            // Adiciona o card ao container principal
            dictionaryContainer.appendChild(termCard);
        });
    };

    // --- FUNÇÃO PARA FILTRAR OS TERMOS (BUSCA) ---
    // É acionada cada vez que o usuário digita no campo de busca.
    const filterTerms = () => {
        const query = searchInput.value.toLowerCase(); // Pega o valor da busca e converte para minúsculas

        // Filtra o array 'termsData' com base na busca
        const filteredTerms = termsData.filter(item => {
            return item.term.toLowerCase().includes(query) || item.definition.toLowerCase().includes(query);
        });

        displayTerms(filteredTerms); // Exibe os termos filtrados
    };

    // --- FUNÇÕES PARA O BOTÃO "VOLTAR AO TOPO" ---
    // Mostra ou esconde o botão com base na posição de rolagem
    const handleScroll = () => {
        // Mostra o botão se o usuário rolou mais de 300px para baixo
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    // Rola a página suavemente para o topo
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Efeito de rolagem suave
        });
    };

    // --- EVENT LISTENERS ---
    // Adiciona um ouvinte de evento ao campo de busca para chamar a função de filtro
    searchInput.addEventListener('input', filterTerms);
    searchButton.addEventListener('click', filterTerms); // Adiciona o evento de clique ao botão
    // Adiciona o ouvinte de rolagem na janela
    window.addEventListener('scroll', handleScroll);
    // Adiciona o ouvinte de clique no botão "Voltar ao Topo"
    backToTopBtn.addEventListener('click', scrollToTop);

    // --- INICIALIZAÇÃO ---
    // Carrega os dados do dicionário assim que a página é carregada
    loadDictionaryData();
});
