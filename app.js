document.getElementById("btnDinamico").addEventListener("click", function() {
    const dicas = [
        "Sempre leia a Constituição com o princípio da dignidade da pessoa humana em mente.",
        "Interprete cada artigo respeitando o contexto histórico e social.",
        "Busque jurisprudência do STF para compreender a aplicação prática dos dispositivos.",
        "Leia em títulos, não em artigos isolados. A Constituição é sistêmica!"
    ];
    
    const mensagem = document.getElementById("mensagem");
    const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
    mensagem.textContent = "📌 Dica: " + dicaAleatoria;
});
