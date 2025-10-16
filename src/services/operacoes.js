class ServiceOperacoes {
    Lista() {
        return ['soma', 'subtração', 'multiplicação', 'divisão', 'potenciação', 'raiz quadrada']
    }

    Soma(num1, num2) {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error('Por favor use apenas números')
        }
        return num1 + num2
    }
    Subtracao(num1, num2) {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error('Por favor use apenas números')
        }
        return num1 - num2
    }
    Multiplicacao(num1, num2) {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error('Por favor use apenas números')
        }
        return num1 * num2
    }
    Divisao(num1, num2) {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error('Por favor use apenas números')
        }
        return num1 / num2
    }
    Potencia(num1, num2) {
        if (isNaN(num1) || isNaN(num2)) {
            throw new Error('Por favor use apenas números')
        }

        // foi mal sor sei q deve ter outro jeito muito melhor de fazer isso mas infelizmente não conheço :(

        // let temp = num1
        // for (let i = 1; i < num2; i++) {
        //     temp = temp * num1
        // }
        // return temp

        // esqueçe a mensagem acima, já descobri, mas vou deixar comentado pq eu quero :)
        return Math.pow(num1, num2)
    }
    RaizQuadrada(num1) {
        if (isNaN(num1)) {
            throw new Error('Por favor use apenas números')
        }
        return Math.sqrt(num1)
    }
}

export default new ServiceOperacoes()