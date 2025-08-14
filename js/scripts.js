document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll("#image-picker li");
    const image = document.querySelector("#product-image");
    const priceElement = document.querySelector("#price");
    const darkModeToggle = document.querySelector("#dark-mode-toggle");

    // --- Lógica do Seletor de Cores e Preço ---
    buttons.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            // 1. Remover classe 'selected' de todos os botões
            buttons.forEach((b) => {
                b.querySelector(".color").classList.remove("selected");
            });

            // 2. Adicionar 'selected' ao item clicado
            const button = e.currentTarget; // Usar currentTarget é mais seguro
            button.querySelector(".color").classList.add("selected");

            // 3. Obter dados do item clicado (id da cor e preço)
            const id = button.getAttribute("id");
            const price = button.getAttribute("data-price");

            // 4. Iniciar transição da imagem (diminuir opacidade)
            image.classList.add("changing");

            // 5. Atualizar o preço na tela
            priceElement.innerText = price;

            // 6. Usar 'transitionend' para trocar a imagem somente APÓS a transição de opacidade terminar
            image.addEventListener('transitionend', () => {
                image.setAttribute("src", `img/iphone_${id}.png`);
                image.setAttribute("alt", `iPhone 13 Pro na cor ${id}`); // Melhora a acessibilidade do leitor de tela

                // Força o navegador a redesenhar a imagem antes de remover a classe para a transição de volta
                void image.offsetWidth;

                image.classList.remove("changing");
            }, { once: true }); // A opção 'once: true' remove o listener automaticamente após ser disparado
        });
    });

    // --- Lógica do Modo Escuro (Dark Mode) ---
    darkModeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        // Altera o ícone do botão para refletir o estado atual
        if (document.body.classList.contains("dark-mode")) {
            darkModeToggle.innerText = "☀️";
        } else {
            darkModeToggle.innerText = "🌙";
        }
    });

    // --- Lógica de Animação de Scroll (Intersection Observer) ---
    // Cria um "observador" que vigia quando os elementos entram na tela
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Se o elemento estiver visível na tela
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
            // Opcional: para a animação acontecer sempre, adicione um 'else' para remover a classe 'show'
        });
    });

    // Pega todos os elementos com a classe '.hidden' e manda o observador vigiá-los
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});