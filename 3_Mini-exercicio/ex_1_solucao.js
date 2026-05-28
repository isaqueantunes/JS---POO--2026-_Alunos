class Pedido {
    #cliente;

    constructor(cliente) {
        this.#cliente = cliente;
    }

    get cliente() {
        return this.#cliente;
    }

    mostrarPedido() {
        return `Cliente: ${this.cliente} - Pedido enviado!`;
    }
}

class PedidoLanche extends Pedido {

    mostrarPedido() {
        return `Cliente: ${this.cliente} - Pedido de MC-Lanche enviado!`;
    }
}

class PedidoPizza extends Pedido { 

    mostrarPedido() {
        return `Cliente: ${this.cliente} -  Pedido de Pizza de Mussarela enviado!`;
    }
}

function exibirPedido(pedido) {
    return pedido.mostrarPedido();
}

const meuLanche = new PedidoLanche("Carlos");
const minhaPizza = new PedidoPizza("Ana");

document.body.innerHTML = `
    <h1>Resumo dos Pedidos</h1>

    <h2>Pedido 1</h2>
    <p>${exibirPedido(meuLanche)}</p>

    <h2>Pedido 2</h2>
    <p>${exibirPedido(minhaPizza)}</p>
`;