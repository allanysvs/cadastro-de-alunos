const form = document.getElementById("formAluno");
const lista = document.getElementById("listaAlunos");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const curso = document.getElementById("curso").value;

    const item = document.createElement("li");
    // CORRIGIDO: Usando crases (backticks) para Template String
    item.textContent = `${nome} - ${idade} anos - Curso: ${curso}`;

    lista.appendChild(item);

    form.reset();
});