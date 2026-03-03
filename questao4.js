let btn = document.getElementById("btn");

let valores = JSON.parse(localStorage.getItem("valor")) || [];

btn.addEventListener("click", function(){
    let val = document.getElementById("texto").value;
    let tempo = 10000
    let expiracao = Date.now() + tempo;

    let valoresJson = {
        value: val,
        time: expiracao,
    }

    valores.push(valoresJson);

    localStorage.setItem("valor", JSON.stringify(valoresJson));

})

if(Date.now() > valores.time){
    console.log("Seu tempo acabou, valor removido!")
    localStorage.removeItem("valor")
    } 
else{
    console.log("Ainda tem tempo")
}

