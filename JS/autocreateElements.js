// Variáveis responsáveis por todo o aparato da criação de elementos automaticamente

// Área onde os produtos serão gerados automaticamente
const products_recomendation_area = document.querySelector(".products_recomendation");

// Área onde são criadas as recomendações da lojas
const stores_recomendation = document.querySelector(".stores_recomendation");

//Mensagem de carregamento
let loadingMessage = document.getElementById("loading_products_message");

//Variavéis de Controlo

// Elementos criados
let createdElements = 0;
// Número de elementos criados simultaneamente
const atSameTimeCreation  = 10;
// Número total de elementos que podem ser criados (só pra não sobrecarregar o site)
const MaximumElementNumber = 500;

/* ===============================================
    A Lógica pra o algoritmo criar uma secção é a 
    seguinte, ele verifica se o scroll do usúario
    é equivalente ao tamanho da página, se a 
    resposta pra essa condição for sim, isso quer
    dizer que o usúario chegou ao fim da página
    então o algoritmo criará 10 novos elementos e 
    atribuirá a eles as caracteristicas (atibutos)
    dos itens presentes no site, após chegar ao 
    fim do site o usúario verá uma mensagem 
    anunciando o fim fo scroll.
   ===============================================
*/ 
function elementCrafting ()
    {
        // Criação de um elemento do tipo div
        const Element = document.createElement("div");

        // Adicionar a classe responsável pelo estilo
        Element.className = "produto";

        createdElements++;

        Element.innerHTML = `
            <legend class="state">Esgotado</legend>
            <img class="product_image" src="">
            <h3 class="product_name">Um produto qualquer</h3>
            <h3 class="product_price">200.000kz's</h3>
            <h4 class="product_description">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus esse consequatur corporis iste eius aspernatur, deleniti, illum maiores mollitia ab natus vel, asperiores nobis id molestias! Repudiandae quae alias exercitationem?</h4>
            <div class="colors">
                <div class="color"></div>
                <div class="color"></div>
                <div class="color"></div>
            </div>
            <h5 class="categorie">Categoria: Informática</h5>
        `;
        products_recomendation_area.appendChild(Element);
    }
function loteCrafting (qtd)
    {
        for (let i = 0; i < qtd; i++) {
            if (createdElements < MaximumElementNumber) {
                elementCrafting();
            }
            
        }
    }
loteCrafting(10);

window.addEventListener("scroll", () => {
    const page_total_height = document.documentElement.scrollHeight;
    const actualUser_scrollPosition = window.scrollY + window.innerHeight;

    if (actualUser_scrollPosition >= page_total_height - 5) {
        if (createdElements < MaximumElementNumber) {
            loadingMessage.classList.add("show")
            setTimeout(() => {

                loteCrafting(10);

                loadingMessage.classList.remove("show");
            }, 2000);
        }
    }
})