import { buscarTransacoes, calcularResumo } from "./finance.js";

const inicializarApp = async () => {
    try {
        const transacoes = await buscarTransacoes();
        const resumo = calcularResumo(transacoes);

        console.log("Resumo Financeiro:", resumo);
        // Aqui você pode atualizar o DOM para exibir os valores na tela
    } catch (error) {
        console.error("Erro ao carregar o aplicativo:", error);
    }
};

inicializarApp();