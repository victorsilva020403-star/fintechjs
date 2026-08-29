// const fila = ["Luiz", "Ana", "Roberta"];

// function ExibirFila(lista) {
//     if (lista.length === 0) {
//         console.log("Fim da fila (fila vazia)");
//     } else {
//         console.log("Clientes na fila: " + lista.length);
        
//         for (let i = 0; i < lista.length; i++) {
//             console.log((i + 1) + "º cliente: " + lista[i]);
//         }
//     }
// }

// // Exibe a fila inicial com os 3 clientes
// ExibirFila(fila);

// // Atende todos os clientes da fila
// while (fila.length > 0) {
//     console.log("Atendendo o cliente: " + fila.shift());
// }

// // Exibe a fila novamente (agora vazia)
// ExibirFila(fila);


let fila = [];

function adicionarCliente(){
let nome = prompt("--- Digite o nome do cliente: ");

if (nome){
    let confirma = confirm(`Deseja adicionar o cliente: ${nome} ? `);
    if(confirma){
        fila.push(nome);
    }
}else{
    alert("Você não digitou o nome!");
}
}

function atenderCliente(){
    if(fila.length > 0){
        let nome = fila.shift();

        alert(`Cliente ${nome} atendido`);

    }else{
        alert("Fila vazia!");
    }
}







