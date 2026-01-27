alert('Bem-vindo ao nosso site!');

let nome = "Lua"
let idadee = 25;
let numeroDeVendas = 50;
let saldoDisponivel = 1000;

alert("Erro! preencha todos os campoos");

let mensagemDeErro = "Erro! preencha todos os campos";
alert(mensagemDeErro);

let name = prompt('Qual é o seu nome?');
alert('Olá, ' + name + '!');    

let idade = prompt('Digite sua idade');

if (idade >= 18) {
    alert('Você é maior de idade.');
} else {
    alert('Você é menor de idade.');
}


let diaSabado = 'sábado';
let diaDomingo = 'domingo';

let chute = prompt('Que dia da semana é hoje?');

    // Usamos == para comparar e || para dizer "OU"
    if (chute == diaSabado || chute == diaDomingo) {
        alert('Bom final de semana!');
    } else {
        alert('Boa semana!');
    }
 