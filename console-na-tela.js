// Redireciona console.log/info/warn/error para a página.
(function () {
  const saida = document.getElementById("console");

  function formatar(valor) {
    if (typeof valor === "string") return valor;
    if (valor instanceof Error) return valor.message;
    try { return JSON.stringify(valor); } catch (e) { return String(valor); }
  }

  function escrever(tipo, args) {
    const linha = document.createElement("div");
    linha.className = "linha " + tipo;
    linha.textContent = Array.from(args).map(formatar).join(" ");
    saida.appendChild(linha);
  }

  ["log", "info", "warn", "error"].forEach(function (tipo) {
    const original = console[tipo];
    console[tipo] = function () {
      escrever(tipo, arguments);
      original.apply(console, arguments);
    };
  });

  window.addEventListener("error", function (e) {
    escrever("error", ["Erro: " + e.message]);
  });
})();
