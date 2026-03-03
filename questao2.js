btn = document.getElementById("btn")

btn.addEventListener("click", function(){
    let nome = document.getElementById("nome").value;

    let nomeS = nome.split(" ")
    let quantidade = nomeS.length
    console.log(quantidade)

    let email = document.getElementById("email").value;

    if (email.includes("@") && email.includes(".")) {
        console.log("Email Valido")
        let p = document.getElementById("textoE");
        p.innerHTML = ""

        let borda = document.getElementById("email")
        borda.style.border = "5px solid green";
    }
    else{
        console.log("Email Invalido")
        document.getElementById("textoE").textContent = "Email Invalido!"
        let borda = document.getElementById("email")
        borda.style.border = "";
    }
})

