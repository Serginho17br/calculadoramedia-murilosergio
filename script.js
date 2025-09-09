function sub(){
    var num1 =  parseFloat(document.getElementById('valor_1').value);
    var num2 =  parseFloat(document.getElementById('valor_2').value);
    var num3 =  parseFloat(document.getElementById('valor_3').value);

    var resultado = num1 - num2 - num3;
    document.getElementById(result).innerText = resultado;
}