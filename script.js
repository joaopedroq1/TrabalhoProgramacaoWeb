document.addEventListener("DOMContentLoaded", function() {
    const formulario = document.getElementById("formulario-contato");
    const statusMensagem = document.getElementById("status-mensagem");

    formulario.addEventListener("submit", function(evento) {
        // Previne o recarregamento da página
        evento.preventDefault();

        // Captura os valores dos campos
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Limpa classes anteriores de status
        statusMensagem.className = "";

        // Validação simples
        if (nome === "" || email === "" || mensagem === "") {
            statusMensagem.textContent = "Por favor, preencha todos os campos obrigatórios.";
            statusMensagem.classList.add("erro");
            return;
        }

        // Validação de formato de e-mail (básica)
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            statusMensagem.textContent = "Por favor, insira um endereço de e-mail válido.";
            statusMensagem.classList.add("erro");
            return;
        }

        // Simulação de envio
        statusMensagem.textContent = "Enviando mensagem...";
        statusMensagem.style.color = "#f39c12"; // Laranja (status carregando)

        setTimeout(() => {
            // Após 1.5 segundos, exibe o sucesso e reseta o formulário
            statusMensagem.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
            statusMensagem.style.color = ""; // Limpa estilo inline
            statusMensagem.classList.add("sucesso");
            formulario.reset();
        }, 1500);
    });
});