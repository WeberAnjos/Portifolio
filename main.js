let dark = document.getElementById("inputModo")
dark.addEventListener('change', () => { document.body.classList.toggle("modo_claro") })

function menu() {
    let menu = document.getElementById("menu")
    let opcoes = document.getElementById("opcoes")

    if (menu.checked === true) {
        opcoes.style.display = "flex"
    }
    else {
        opcoes.style.display = "none"
    }
}


function telefone() {
    let numero = document.getElementById("telefone").value

    if (numero[0] != "(") {
        if (numero[0] != undefined) {
            document.getElementById("telefone").value = "(" + numero[0];
        }
    }

    if (numero[3] != ")") {
        if (numero[3] != undefined) {
            document.getElementById("telefone").value = numero.slice(0, 3) + ")" + numero[3];
        }
    }

    if (numero[4] != " ") {
        if (numero[4] != undefined) {
            document.getElementById("telefone").value = numero.slice(0, 4) + " " + numero[4];
        }
    }

    if (numero[10] != "-") {
        if (numero[10] != undefined) {
            document.getElementById("telefone").value = numero.slice(0, 10) + "-" + numero[10];
        }
    }    
}



let carregar = document.getElementById("carregar")
let content = document.getElementById("circulo")

window.addEventListener("load", () => {
    carregar.style.opacity = "0"
    setTimeout(() => {
        carregar.style.display = "none"
        content.style.display = "block"
    },
        500)
})


const estilo = document.createElement('style');
estilo.textContent = `
  .ripple {
    position: fixed;
    width: 10px;
    height: 10px;
    background: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    transform: scale(0);
    pointer-events: none;
    animation: ripple 400ms ease-out forwards;
  }
  @keyframes ripple {
    to {
      transform: scale(8);
      opacity: 0;
    }
  }
`;
document.head.appendChild(estilo);

document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);

    ripple.addEventListener('animationend', () => ripple.remove());
});

function modal() {
    let modal = document.getElementById("modal")
    let portifolio = document.getElementById("portifolio")
    let fechar = document.getElementById("fechar")

    modal.showModal()
    portifolio.style.filter = "blur(5px)"

    fechar.addEventListener('click', ()=> {
        modal.close()

        portifolio.style.filter = "blur(0px)"
    })
}