function validarLogin() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  // Pega o parâmetro dest da URL
  const params = new URLSearchParams(window.location.search);
  const dest = params.get("dest");

  if (usuario === "admin" && senha === "123456") {
    if (dest === "servicos") {
      window.location.href = "../servicos/index3.html";
    } else if (dest === "historia") {
      window.location.href = "../historia/index4.html";
    } else {
      window.location.href = "../servicos/index3.html"; // página padrão
    }
    return false;
  } else {
    alert("Usuário ou senha incorretos!");
    return false;
  }
}

function enviarOrcamento(event) {
  event.preventDefault();
  document.getElementById("mensagem-orcamento").innerText = "Orçamento enviado com sucesso! Em breve entraremos em contato.";
  // Usa o valor do campo telefone (pré-preenchido ou digitado)
  const telefone = document.getElementById("telefone").value;
  const smsLink = `sms:${telefone}?body=Olá, recebemos sua solicitação de orçamento!`;
  const link = document.getElementById("enviar-sms-link");
  link.href = smsLink;
  link.innerText = "Clique aqui para enviar um SMS de confirmação";
  link.style.display = "inline";
  document.getElementById("form-orcamento").reset();
}

window.onload = function() {
  const destaque = localStorage.getItem("destaque");
  if (destaque && document.getElementById("destaque-home")) {
    document.getElementById("destaque-home").innerText = destaque;
  }

  // Exibe o conteúdo editável da home salvo pelo admin
  const conteudo = localStorage.getItem("conteudoHome");
  if (conteudo && document.getElementById("conteudo-home")) {
    document.getElementById("conteudo-home").innerHTML = conteudo;
  }
};