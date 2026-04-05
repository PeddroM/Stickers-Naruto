const img = document.querySelector("#img-icon")
img.addEventListener("click", ()=>{
    if(img.style.border === "2px solid red"){
        img.style.border = "none";
    } else{
        img.style.border = "2px solid red";
    }
    
})

const btnChecker = document.querySelector("#checker");
const resultadoParrafo = document.querySelector("#result");

btnChecker.addEventListener("click", () =>{
    const cant1 = Math.max(0, Number(document.querySelector("#stk1").value) || 0);
    const cant2 = Math.max(0, Number(document.querySelector("#stk2").value) || 0);
    const cant3 = Math.max(0, Number(document.querySelector("#stk3").value) || 0);

    const total = cant1 + cant2 + cant3;

    if(total <= 10){
        resultadoParrafo.innerHTML = "Llevas " + total + " stickers";
    } else{
        resultadoParrafo.innerHTML = "Llevas demasiados stickers";
    }
})

const btnPass = document.querySelector("#btn-pass")
const passResult = document.querySelector("#pass-result")

btnPass.addEventListener("click", () => {
    const val1 = document.querySelector("#select1").value;
    const val2 = document.querySelector("#select2").value;
    const val3 = document.querySelector("#select3").value;

    const passwordCompleto = val1 + val2 + val3;

    if(passwordCompleto ==="911"){
        passResult.innerHTML = "Password 1 correcto";
    }else if(passwordCompleto === "714"){
        passResult.innerHTML = "Password 2 es correcto";
    }else{
        passResult.innerHTML = "Password Incorrecto"
    }
})