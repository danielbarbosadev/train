const paginaAtual = window.location.pathname.split("/").pop();
const btnTreino = document.getElementById("treino")
const btnProgresso = document.getElementById("progresso")
const btnPerfil = document.getElementById("perfil")
const txtTreino = document.getElementById("nome-treino")
const txtProgresso = document.getElementById("nome-progresso")
const txtPerfil = document.getElementById("nome-perfil")



function atualizarPagina() 
{
    switch (paginaAtual) 
    {
        case "index.html":
            btnTreino.classList.add('ativo')
            txtTreino.classList.add('ativo')
        break;

        case "bottom-nav.html":
            btnProgresso.classList.add('ativo')
            txtProgresso.classList.add('ativo')
        break;

        case "perfil.html":
            btnPerfil.classList.add('ativo')
            txtPerfil.classList.add('ativo')
        break;
    
        default:
            alert("Pagina não encontrada")
        break;
    }
}

function inicializarIcones() 
{
    lucide.createIcons();
}

inicializarIcones();
atualizarPagina();