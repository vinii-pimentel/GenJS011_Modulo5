let input = require('readline-sync');

let n1,n2,n3,n4;

n1 = input.questionFloat("Insira a primeira nota: ");
n2 = input.questionFloat("Insira a segunda nota: ");
n3 = input.questionFloat("Insira a terceira nota: ");
n4 = input.questionFloat("Insira a quarta nota: ");

let media = (n1+n2+n3+n4)/4;

console.log(`Sua média é igual a: ${media}`);