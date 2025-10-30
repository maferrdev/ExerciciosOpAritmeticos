let produto = prompt("Digite o nome do produto:");
let preco = parseFloat(prompt("Digite o preço do produto:"));
let desconto = preco * 0.9;
console.log(`O produto ${produto} com 10% de desconto custa R$${desconto.toFixed(2)}`);
