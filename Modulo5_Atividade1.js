let input = require('readline-sync');

let salario, abono;

salario = input.questionFloat("Insira o salário: ");
abono = input.questionFloat("Insira o abono: ");

let sum = salario + abono;

console.log(`Seu novo salário é igual a: ${sum}`);