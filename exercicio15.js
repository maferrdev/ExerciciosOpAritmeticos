let peso = parseFloat(prompt("Digite seu peso (kg):"));
let altura = parseFloat(prompt("Digite sua altura (m):"));
let imc = peso / (altura ** 2);
console.log("Seu IMC é:", imc.toFixed(2));
