let num = -23;

if (num >0 && num % 2 == 0){
    console.log("Positivo e Par")
}

else if (num >0 && num % 2 != 0){
    console.log("Positivo e ímpar")
}

else if (num <0 && num % 2 != 1){
    console.log("Negativo e ímpar")
}
else if (num <0 && num % 2 ==0){
    console.log("Negativo e par")
}
else{
    console.log("Zero")
}