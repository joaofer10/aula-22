// // parametros

// function soma (n1, n2){
//     console.log(n1+n2)
// }

// // argumentos
// // se não tiver nada dará erro

// soma() 
// soma(1, 2)
// soma(-1, 1)

// // atividade de exemplo:

// let input1 = Number(prompt('digite um numero para soma'))
// let input2 = Number(prompt('digite um numero para soma'))

// soma(input1, input2)

// atividade de exemplo2:

function olaAlguem(nome){
    console.log('ola', nome,'tudo bem')
}
function estaBem(pergunta) {
    if(pergunta === 'sim'){
        console.log('que bom!')
    } else if(pergunta === 'não'){
        console.log('putz... espero que você melhore')
    } else{
        console.log('erro')
    }
}

olaAlguem(prompt('digite seu nome'))
estaBem(prompt('você está bem?'))
