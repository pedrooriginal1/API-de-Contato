function enviarMensagem(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  fetch("http://localhost:3000/enviar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, mensagem })
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      alert(" Mensagem enviada com sucesso! Entraremos em contato em breve.");
      document.querySelector("form").reset();
    } else {
      alert(" Erro ao enviar: " + (data.error || "Tente novamente mais tarde."));
    }
  })
  .catch(err => {
    console.error("Erro de conexão:", err);
    alert(" Falha ao conectar com o servidor.");
  });
}


