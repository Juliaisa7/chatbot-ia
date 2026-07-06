async function enviarMensagem() {

    const input = document.getElementById("mensagem");
    const chat = document.getElementById("chat");

    const mensagem = input.value.trim();

    if (!mensagem) return;

    chat.innerHTML += `
        <div class="message user">
            ${mensagem}
        </div>
    `;

    input.value = "";

    chat.innerHTML += `
        <div class="message bot" id="loading">
            Pensando...
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

    const resposta = await fetch("/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            mensagem
        })
    });

    const dados = await resposta.json();

    document.getElementById("loading").remove();

    chat.innerHTML += `
        <div class="message bot">
            ${dados.resposta}
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;
}

document
.getElementById("mensagem")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        enviarMensagem();
    }

});