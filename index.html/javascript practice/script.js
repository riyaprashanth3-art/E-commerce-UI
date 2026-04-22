function add(){
    let number1=document.getElementById("number1").value
    let number2=document.getElementById("number2").value
    let sum=Number(number1)+Number(number2)
    document.getElementById("result").innerHTML="result: "+sum
    
}

function clearText(){
    console.log("clear")
    document.getElementById("number1").value = " ";
    document.getElementById("number2").value = " ";
    document.getElementById("result").innerHTML = " ";
}
 