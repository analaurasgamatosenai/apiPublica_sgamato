const btnpesquisarEmp = document.getElementById("btnPesquisar");
const btnlimparEmp = document.getElementById("btnLimpar");
const resultEmp = document.getElementById("resultado");

btnpesquisarEmp.addEventListener("click", async (event) => {
    event.preventDefault();

    const inputEmp = document.getElementById("cnpjInput");
    const valorEmp = inputEmp.value.replace(/\D/g, ""); 
    if (valorEmp.length !== 14) {
        alert("Por favor, insira um CNPJ válido");
        return;
    }

    const url = `https://brasilapi.com.br/api/cnpj/v1/${valorEmp}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "CNPJ não encontrado!");
            console.error("Erro da API:", data);
            return;
        }

        atribuirCampos(data);
    } catch (erro) {
        console.error("Erro ao buscar CNPJ!", erro);
        alert("Erro ao buscar!");
    }
});

function atribuirCampos(data) {
    document.querySelector("#nome").value = data.razao_social;
    document.querySelector("#data").value = data.data_inicio_atividade;
    document.querySelector("#cidade").value = data.municipio;

};
btnlimparEmp.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#cnpjInput").value = "";
    document.querySelector("#nome").value = "";
    document.querySelector("#data").value = "";
    document.querySelector("#cidade").value = "";

})