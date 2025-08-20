document.getElementById("calcular").addEventListener("click", function () {
  let notas = [
    parseFloat(document.getElementById("nota1").value),
    parseFloat(document.getElementById("nota2").value),
    parseFloat(document.getElementById("nota3").value),
    parseFloat(document.getElementById("nota4").value),
  ];

  if (notas.includes(NaN)) {
    document.getElementById("resultado").innerText = "Digite todas as notas!";
    return;
  }

  let soma = notas.reduce((acc, nota) => acc + nota, 0);
  let media = soma / notas.length;

  let status = media >= 7 ? "Aprovado ✅" : "Reprovado ❌";

  document.getElementById("resultado").innerText = `Média: ${media.toFixed(
    2
  )} - ${status}`;
});
