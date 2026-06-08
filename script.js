/* Crie um programa que solicite ao usuario um numero apos receber o numero o programa deverá exibir a tabuada desse numero realizando as multiplicações de 1 a 10 */


/* alert("Seja bem vindo ao mundo calculador! Vamos começar?")

let numeroUsuario = Number(prompt("Primeiro passo: Adicione o numero que você deseja fazer a multiplicação"));

alert(`Segundo passo: Confirme se seu numero é o ${numeroUsuario}`);

let inicioTabuada = 1 // pelo o que o numero do usuario esta sendo calculado 
let valor=10 // ate onde vai calcular
let resposta = ""; // resposta vazia para mostrar tudo em um só alerta de acordo com o conteudo do while

while( inicioTabuada <= valor){ 
    let resultadoTabuada = inicioTabuada * numeroUsuario
    resposta = resposta + `${numeroUsuario} x ${inicioTabuada} = ${resultadoTabuada}\n` // chamando a variavel resposta para calcular em linhas diferentes porem em apenas um alerta, o \n serve para pular linhas, 
    inicioTabuada= inicioTabuada + 1
}
alert(resposta) // o alerta esta puxando a resposta "vazia", deve ficar fora do while para nao ir diversas vezes

*/


/* JOGO DE ADIVINHAÇÃO - o programador devera possuir um numero secreto definido pelo desenvolvedor. O usuario deve tentar adivinhar, porem tera um numero limitado de tentativas para descobrir qual é o numero */ 

alert(" Olá! Bem vindo ao jogo de adivinhação. Vamos começar ?! ");

alert("No jogo, voce terá 3 tentativas para adivinhar o numero secreto");

alert( "O numero secreto é o Y do calculo a seguir");
alert("DICA: 4 x Y = U  &  U = 5 + 5 (2 x 2)" );


let numeroY = 6 
let quantidadeTentativas = 3
let quantidadeFinal = 0

while(quantidadeTentativas > quantidadeFinal){
    let tentativaNumero= Number (prompt("Agora coloque o valor do Y, conforme as suas suspeitas e calculos..."))

    if(tentativaNumero ==  numeroY ){
        alert("Você conseguiu!! Parabens pela dedicação no calculo...ou no chute")
        break
        
    } else{
        quantidadeTentativas= quantidadeTentativas-1
        alert("Infelizmente nao foi dessa vez, aprenda mais matematica e operações basicas para continuar")
}
if( quantidadeTentativas== quantidadeFinal)
{
    alert("acabaram as suas tentativas, reinicie o jogo para tentar novamente");
}
}







