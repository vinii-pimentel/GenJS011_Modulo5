let input = require('readline-sync');

let n1,n2,n3,n4;

n1 = input.questionFloat("Insira o valor do Salário Bruto: ");
n2 = input.questionFloat("Insira o valor do Adicional Noturno: ");
n3 = input.questionFloat("Insira o valor das Horas Extras: ");
n4 = input.questionFloat("Insira o valor dos Descontos do Colaborador: ");

let liquido = n1+n2+(n3*5)-n4;

console.log(`Seu Salário Líquido é igual a: ${liquido}`);