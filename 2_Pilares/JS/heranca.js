// Classe Pai
class Animal {
    constructor(nome) {
        this.nome = nome
    }

    // Método dormir (Classe Pai)
    // Será herdado por todos os filhos) Objetos
    dormir() {
        return `${this.nome} está dormindo.`
    }
}

// Classe Cavalo
class Cavalo extends Animal {
    // Método exclusivo da Classe cavalo
    relinchar() {
        return `${this.nome} fez: Iiiirrrrí.`
    }
}

// Classe Bode
class Bode extends Animal {
    // Método exclusivo da Classe bode
    berrar() {
        return `${this.nome} fez: Bééé!!`
    } 
}

// Criando instâncias ou objetos
const cavalo = new Cavalo('Dourado')
const bode = new Bode('Zeus')

// Exibindo
document.body.innerHTML = `
    
    <h1>Herança</h1>

    <h2>Cavalo</h2>
    <!-- Método herdado -->
    <p>${cavalo.dormir()}</p>
    <!-- Método próprio -->
    <p>${cavalo.relinchar()}</p>

    <h2>Bode</h2>
    <!-- Método herdado -->
    <p>${bode.dormir()}</p>
    <!-- Método próprio -->
    <p>${bode.berrar()}</p>

`