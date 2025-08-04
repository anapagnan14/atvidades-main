
let statuspedido = "pendente";

 if (statuspedido === "pendente" ){
console.log("Seu pedido está aguardando confirmação")}
else if (statuspedido === "processando"){
console.log("Seu pedido está sendo preparado para envio")}
else if (statuspedido === "enviado"){
console.log("Seu pedido saiu para entrega, fique atento")}
else if ( statuspedido === "entregue"){
console.log ("Seu pedido foi entregue com sucesso")}
else{
console.log("pedido invalido, verifique o codigo do pedido.")}


switch (statuspedido) {

    case "pendente":
        console.log("Seu pedido está aguardando confirmação");
        break;
    case "processando":
        console.log("Seu pedido está sendo preparado para envio");
        break;
    case "enviado":
        console.log("Seu pedido saiu para entrega, fique atento");
      break;
    case "entregue":
        console.log("Seu pedido foi entregue com sucesso");
        break;

     default:
        console.log("pedido invalido, verifique o codigo do pedido.")
        break;

}  














