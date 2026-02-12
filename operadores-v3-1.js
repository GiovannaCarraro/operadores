const input01 = document.getElementById('valor01');
const input02 = document.getElementById('valor02');

const resultado = document.getElementById('resultado');

function somar(){
    const v1 = parseFloat(input01.value);
    const v2 = parseFloat(input01.value);
   
    if(isNaN (v1) || isNaN(v2)) {

        alert('valor01 ou valor02 invalido. digite um numero');

    } else {
        resultado.style.display = 'flex';

        resultado.innerHTRML = `<h2> Memória de Cálculo </h2>
            <ul>
                <li>Operação: <span>SOMA</span> </li>
                <li>Valor 01 digitado pelo usuário: <span> ${v1} </span>  </li>
                <li>Valor 02 digitado pelo usuário: <span> ${v2} </span>  </li>
                <li>O resultado da operação é ${v1} + ${v2} = <span>${v1 + v2}</span> </li>
            </ul>`
    }
};

function limpar(){
    resultado.style.display = 'none';
    input01.value = '';
    input02.value = '';
    input01.focus();
    }