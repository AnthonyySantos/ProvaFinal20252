let listaForm = document.getElementById("listaForm");

let listas = JSON.parse(localStorage.getItem("lista")) || [];

listaForm.onsubmit = (event) => {
    event.preventDefault();

    let itens = document.getElementById('fazeres').value;

    listas.push(itens);

    localStorage.setItem("lista", JSON.stringify(listas));

    addLista();
}

function addLista(){
    
    let lista = document.getElementById("lista")
    lista.innerHTML = ""

    for(let i = 0; i < listas.length; i++){
        let listaA = listas[i]

        lista.innerHTML += `
                <li>${listaA}</li>
            
        `;
    }
}

addLista();
   