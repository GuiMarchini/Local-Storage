let aviso = document.getElementById("fundoaviso");
let cards = document.querySelectorAll("#cards");
let fechar = document.getElementById("btn-fechar");


cards.forEach(card => {
card.onclick = () => {
  fundoaviso.style.display = "block"
}
})



let darkmodebtn = document.getElementById("switch");

function dark(){
  if(darkmodebtn.checked){
  document.body.classList.add("darkmode")
  localStorage.setItem("mode", "escuro")
}
else{
  document.body.classList.remove("darkmode")
  localStorage.setItem("mode", "claro")
}
}

addEventListener("DOMContentLoaded", ()=>{
  let status = localStorage.getItem("mode")
  if(status ==="escuro"){
    darkmodebtn.checked = true
  }
  else {
    darkmodebtn.checked = false
  }
  dark()
})


let cpf = document.getElementById("inp-cpf");

cpf.addEventListener("input", mascara_cpf);

function mascara_cpf () {
    let CPF = document.getElementById("inp-cpf").value;
    CPF = CPF.slice(0,14);
    document.getElementById("inp-cpf").value = CPF


if (CPF[3]!=".")
    {
    if (CPF[3]!=undefined)
      {
      document.getElementById("inp-cpf").value = CPF.slice(0,3) + "." + CPF[3];
      }
}
  
  if (CPF[7]!=".")
    {
    if (CPF[7]!=undefined)
      {
      document.getElementById("inp-cpf").value = CPF.slice(0,7) + "." + CPF[7];
      }
}
    
  if (CPF[11]!="-")
    {
    if (CPF[11]!=undefined)
      {
      document.getElementById("inp-cpf").value = CPF.slice(0,11) + "-" + CPF[11];
      }
}
  
}


let telefone = document.getElementById("inp-telefone");

telefone.addEventListener("input", mascara_telefone);

function mascara_telefone () {
  let TELEFONE = document.getElementById("inp-telefone").value;
  TELEFONE = TELEFONE.slice(0,16)
  document.getElementById("inp-telefone").value = TELEFONE;
  
  if (TELEFONE[0]!="(")
  {
    if (TELEFONE[0]!=undefined)
    {
      document.getElementById("inp-telefone").value = TELEFONE.slice(0,0) + "(" + TELEFONE[0];
    }
  }
  
  if (TELEFONE[3]!=")")
  {
    if (TELEFONE[3]!=undefined)
    {
      document.getElementById("inp-telefone").value = TELEFONE.slice(0,3) + ") " + TELEFONE[3] + " ";
    }
  }
  
  
  
    if (TELEFONE[11]!="-")
  {
    if (TELEFONE[11]!=undefined)
    {
      document.getElementById("inp-telefone").value = TELEFONE.slice(0,11) + "-" + TELEFONE[11];
    }
  }
  
}

let rg = document.getElementById("rg");

rg.addEventListener("input", mascara_rg);

function mascara_rg () {
    let RG = document.getElementById("rg").value;
    RG = RG.slice(0,10);
    document.getElementById("rg").value = RG


if (RG[2]!=".")
    {
    if (RG[2]!=undefined)
      {
      document.getElementById("rg").value = RG.slice(0,2) + "." + RG[2];
      }
}
  
  if (RG[6]!=".")
    {
    if (RG[6]!=undefined)
      {
      document.getElementById("rg").value = RG.slice(0,6) + "." + RG[6];
      }
}

  
}

let enviarbtn = document.getElementById("btn-enviar");




function enviar(){
  let nome2 = document.getElementById("inp-nome").value
  let endereco2 = document.getElementById("inp-endereco").value
  let telefone2 = document.getElementById("inp-telefone").value
  let cpf2 = document.getElementById("inp-cpf").value
  let idade2 = document.getElementById("idade").value
  let rg2 = document.getElementById("rg").value

  localStorage.setItem("nome2", nome2.value)
  localStorage.setItem("endereco2", endereco2.value)
  localStorage.setItem("telefone2", telefone2.value)
  localStorage.setItem("cpf2", cpf2.value)
  localStorage.setItem("idade2", idade2.value)
  localStorage.setItem("rg2", rg2.value)


  }

  addEventListener("DOMContentLoaded", ()=>{
    document.getElementById("inp-nome2").value = localStorage.getItem("nome2")
    document.getElementById("inp-endereco2").value = localStorage.getItem("endereco2")
    document.getElementById("inp-telefone2").value = localStorage.getItem("telefone2")
    document.getElementById("inp-cpf2").value = localStorage.getItem("cpf2")
    document.getElementById("idade2").value = localStorage.getItem("idade2")
    document.getElementById("rg2").value = localStorage.getItem("rg2")
  })
    


