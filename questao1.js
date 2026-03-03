let resultado;
let btn = document.getElementById("btn");

btn.addEventListener("click", function(){
    let texto = document.getElementById("texto").value;
    
    let textoU = texto.toUpperCase();

    let textoD = textoU.replace(/\s+/g," ");

    resultado = textoD.trim();

    document.getElementById("textao").textContent = resultado

    document.getElementById("caracteres").textContent = resultado.length + " Caracteres"
});






