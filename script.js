let cofrePremiado;
let tentativas = 0;
let vitorias = 0;


const cofres = document.querySelectorAll(".cofre");
const resultado = document.getElementById("resultado");
const textoTentativas = document.getElementById("tentativas");
const textoVitorias = document.getElementById("vitorias");
const jogarNovamente = document.getElementById("jogarNovamente");
 

function sortearPremio() {
    cofrePremiado = Math.floor(Math.random() * 3) + 1;
}
 

function abrirCofre(numero) {
    tentativas++;
 
    if (numero === cofrePremiado) {
        resultado.textContent = "Parabéns! Você encontrou o prêmio!";
        vitorias++;
    } else {
        resultado.textContent = "Que pena! Esse cofre está vazio.";
    }
 
  
    cofres.forEach(function(cofre, indice) {
        cofre.disabled = true;
 
        if (indice + 1 === cofrePremiado) {
            cofre.classList.add("verde");
            cofre.textContent = "🏆 Cofre " + (indice + 1);
        } else {
            cofre.classList.add("vermelho");
            cofre.textContent = "❌ Cofre " + (indice + 1);
        }
    });
 
   
    textoTentativas.textContent = tentativas;
    textoVitorias.textContent = vitorias;
}
 

cofres.forEach(function(cofre, indice) {
    cofre.addEventListener("click", function() {
        abrirCofre(indice + 1);
    });
});
 

jogarNovamente.addEventListener("click", function() {
    sortearPremio();
 
    resultado.textContent = "Escolha um cofre para começar.";
 
    cofres.forEach(function(cofre, indice) {
        cofre.disabled = false;
        cofre.classList.remove("verde", "vermelho");
        cofre.textContent = "Cofre " + (indice + 1);
    });
});
 
sortearPremio();