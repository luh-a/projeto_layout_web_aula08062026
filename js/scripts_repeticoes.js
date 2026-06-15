//pegando elementos do DOM
const divfor = document.querySelector('#div-for')

//estrutura de repetições
for (i = 0; i < 10; i++){
    console.log(i)
    divfor.innerHTML += `${i} <br>`
}

//contador e acumulador
const inputNum1 = document.querySelector('#num1')
const btnNum1 = document.querySelector('#btn-num1')
const divResult = document.querySelector('#result-cont-acum')

let cont = 0
let acum = 0.0

btnNum1.addEventListener('click', (evt)=>{
    let numDigitado = Number(inputNum1.value)

    //declaração de contador
    cont++
    //declaração de acumulador
    acum += numDigitado

    if(numDigitado % 2 == 0){
        contPar++
    }else{
        contImpar++
    }

    divResult.innerHTML = `Total de número digitado ${cont} <bt>
    A soma dos números digitado ${acum} <br>
    Total de número Par digitado: ${contPar} <br>
    Total de número impar digitado: ${contImpar} <br>
})