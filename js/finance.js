import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { db } from "./firebase.js";

// Função para buscar e desestruturar os documentos do Firestore
export const buscarTransacoes = async () => {
    const querySnapshot = await getDocs(collection(db, "transacoes"));
    const transacoes = [];
    
    querySnapshot.forEach((doc) => {
        // Desestruturação de objetos ao recuperar dados
        const { descricao, valor, tipo } = doc.data();
        transacoes.push({ id: doc.id, descricao, valor, tipo });
    });

    return transacoes;
};

// Função para filtrar e calcular o resumo de gastos (Entradas vs. Saídas)
export const calcularResumo = (transacoes) => {
    const receitas = transacoes
        .filter(({ tipo }) => tipo === "receita")
        .reduce((acc, { valor }) => acc + valor, 0);

    const despesas = transacoes
        .filter(({ tipo }) => tipo === "despesa")
        .reduce((acc, { valor }) => acc + valor, 0);

    const saldoFinal = receitas - despesas;

    return { receitas, despesas, saldoFinal };
};