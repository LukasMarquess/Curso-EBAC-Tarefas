function Computador(marca, processador, memoria) {
    this.marca = marca
    this.processador = processador
    this.memoria = memoria
    this.ligar = function() {
        console.log("O computador da marca " + this.marca + " está ligado.");
    }
}

function Notebook(marca, processador, memoria, peso) {
    Computador.call(this, marca, processador, memoria)
    this.peso = peso
}

function Desktop(marca, processador, memoria, gabinete) {
    Computador.call(this, marca, processador, memoria)
    this.gabinete = gabinete
}

const Notebook1 = new Notebook("Dell", "Intel i7", "16GB", "2kg")
const Desktop1 = new Desktop("HP", "AMD Ryzen 5", "32GB", "Mid Tower")
const Computador1 = new Computador("Lenovo", "Intel i5", "8GB")
console.log(Notebook1)
console.log(Desktop1)
console.log(Computador1)
Notebook1.ligar()
Desktop1.ligar()
Computador1.ligar()