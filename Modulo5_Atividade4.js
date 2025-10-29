let input = require('readline-sync');

let n1,n2,n3,n4;

n1 = input.questionFloat("Insira o valor de n1: ");
n2 = input.questionFloat("Insira o valor de n2: ");
n3 = input.questionFloat("Insira o valor de n3: ");
n4 = input.questionFloat("Insira o valor de n4: ");

let dife = (n1*n2)-(n3*n4);

console.log(`a diferença entre os produtos é de: ${dife}`);