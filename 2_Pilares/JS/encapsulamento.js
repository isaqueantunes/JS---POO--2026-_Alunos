class Cachorro {
    #nome
    // Atributo capsulado

    constructor(nome){
        this.#nome = nome
    }

    getNome(){
        return this.#nome
    }

    // Setter para modificar algum valor
    setNome(novoNome) {
        this.#nome = novoNome
    }
}


// Criando o objeto
const objeto = new Cachorro ("Rex")

// Alterando nome usando setter
objeto.setNome('Thor')

// Exibindo
document.body.innerHTML = `
    <h1>Encapsulamento</h1>
    <p>Nome: ${objeto.getNome()}</p>
`