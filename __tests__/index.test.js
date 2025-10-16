import { describe, expect, it } from '@jest/globals'
import ServicesOperacoes from '../src/services/operacoes.js'

// eu até ia pesquisar como faz o NaN ali q falhou no teste, mas o sor mesmo disse q não ensinou em sala e não precisava, além de não poder usar a internet :(

describe('Testando Soma', () => {
    it('Testando o valor zero', () => {
        const result = ServicesOperacoes.Soma(0, 0)
        expect(result).toBe(0)
    })
    it('Testando número com vírgula', () => {
        const result = ServicesOperacoes.Soma(1.2, 2.3)
        expect(result).toBe(3.5)
    })
    it('Testando número negativo', () => {
        const result = ServicesOperacoes.Soma(-1, -2)
        expect(result).toBe(-3)
    })
    it('Testando número negativo com vírgula', () => {
        const result = ServicesOperacoes.Soma(-1.2, -2.3)
        expect(result).toBe(-3.5)
    })
    it('Testando Not a Number', () => {
        const result = ServicesOperacoes.Soma('b', 'a')
        expect(result).toBe('n sei oq fazer aqui pra pegar o erro')
    })
})

describe('Testando Subtração', () => {
    it('Testando o valor zero', () => {
        const result = ServicesOperacoes.Subtracao(0, 0)
        expect(result).toBe(0)
    })
    it('Testando número com vírgula', () => {
        const result = ServicesOperacoes.Subtracao(1.2, 0.2)
        expect(result).toBe(1)
    })
    it('Testando número negativo', () => {
        const result = ServicesOperacoes.Subtracao(-1, -2)
        expect(result).toBe(1)
    })
    it('Testando número negativo com vírgula', () => {
        const result = ServicesOperacoes.Subtracao(-1.2, -0.2)
        expect(result).toBe(-1)
    })
    it('Testando Not a Number', () => {
        const result = ServicesOperacoes.Subtracao('b', 'a')
        expect(result).toBe('n sei oq fazer aqui pra pegar o erro')
    })
})

describe('Testando Multiplicação', () => {
    it('Testando o valor zero', () => {
        const result = ServicesOperacoes.Multiplicacao(0, 0)
        expect(result).toBe(0)
    })
    it('Testando número com vírgula', () => {
        const result = ServicesOperacoes.Multiplicacao(1.5, 2.5)
        expect(result).toBe(3.75)
    })
    it('Testando número negativo', () => {
        const result = ServicesOperacoes.Multiplicacao(-1, -2)
        expect(result).toBe(2)
    })
    it('Testando número negativo com vírgula', () => {
        const result = ServicesOperacoes.Multiplicacao(-1.5, -2.5)
        expect(result).toBe(3.75)
    })
    it('Testando Not a Number', () => {
        const result = ServicesOperacoes.Multiplicacao('b', 'a')
        expect(result).toBe('n sei oq fazer aqui pra pegar o erro')
    })
})

describe('Testando Divisão', () => {
    it('Testando o valor zero', () => {
        const result = ServicesOperacoes.Divisao(0, 0)
        expect(result).toBe(NaN)
    })
    it('Testando número com vírgula', () => {
        const result = ServicesOperacoes.Divisao(1.5, 2.5)
        expect(result).toBe(0.6)
    })
    it('Testando número negativo', () => {
        const result = ServicesOperacoes.Divisao(-1, -2)
        expect(result).toBe(0.5)
    })
    it('Testando número negativo com vírgula', () => {
        const result = ServicesOperacoes.Divisao(-1.5, -2.5)
        expect(result).toBe(0.6)
    })
    it('Testando Not a Number', () => {
        const result = ServicesOperacoes.Divisao('b', 'a')
        expect(result).toBe('n sei oq fazer aqui pra pegar o erro')
    })
})

describe('Testando Potencia', () => {
    it('Testando o valor zero', () => {
        const result = ServicesOperacoes.Potencia(0, 0)
        expect(result).toBe(1)
    })
    it('Testando número com vírgula', () => {
        const result = ServicesOperacoes.Potencia(1.5, 2.5)
        expect(result).toBe(2.7556759606310753604719445840441)
    })
    it('Testando número negativo', () => {
        const result = ServicesOperacoes.Potencia(-1, -2)
        expect(result).toBe(1)
    })
    it('Testando número negativo com vírgula', () => {
        const result = ServicesOperacoes.Potencia(-1.5, -2.5)
        expect(result).toBe(NaN)
    })
    it('Testando Not a Number', () => {
        const result = ServicesOperacoes.Potencia('b', 'a')
        expect(result).toBe('n sei oq fazer aqui pra pegar o erro')
    })
})

describe('Testando Raiz Quadrada', () => {
    it('Testando o valor zero', () => {
        const result = ServicesOperacoes.RaizQuadrada(0)
        expect(result).toBe(0)
    })
    it('Testando número com vírgula', () => {
        const result = ServicesOperacoes.RaizQuadrada(1.5)
        expect(result).toBe(1.2247448713915890490986420373529)
    })
    it('Testando número negativo', () => {
        const result = ServicesOperacoes.RaizQuadrada(-1)
        expect(result).toBe(NaN)
    })
    it('Testando número negativo com vírgula', () => {
        const result = ServicesOperacoes.RaizQuadrada(-1.5)
        expect(result).toBe(NaN)
    })
    it('Testando Not a Number', () => {
        const result = ServicesOperacoes.RaizQuadrada('b')
        expect(result).toBe('n sei oq fazer aqui pra pegar o erro')
    })
})