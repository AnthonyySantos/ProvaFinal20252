let btn = document.querySelectorAll(".tabs button");
let cont = document.querySelectorAll(".cont")

function umaAba(numero){

    for( let i = 0; i < btn.length; i++){
        btn[i].classList.remove("ativo")
            
    }    

    for( let i = 0; i < btn.length; i++){
        cont[i].style.display = "none"
    }

    let btnAtivo = document.querySelector(`[data-tab="${numero}"]`);
    btnAtivo.classList.add("ativo");
    document.getElementById(`content-${numero}`).style.display = "block";

    localStorage.setItem("ultima", numero);
}

for(let i = 0; i < btn.length; i++){
    let botao = btn[i];
    botao.addEventListener("click", function(){
        let numero = this.getAttribute("data-tab");
        umaAba(numero)
    })
}

let salvamento = localStorage.getItem("ultima")

if(salvamento){
    umaAba(salvamento);
}
else{
    umaAba(1)
}