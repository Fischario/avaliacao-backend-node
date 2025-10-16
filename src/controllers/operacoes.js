import operacoes from '../services/operacoes.js'
import ServiceOperacoes from '../services/operacoes.js'

class ControllerOperacoes {
    Lista(req, res) {
        try {
            const operacoes = ServiceOperacoes.Lista()
            res.status(200).send({
                operacoes: operacoes
            })
        } 
        catch (error) {
            
        }
    }

    Soma(req, res) {
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2
            const result = ServiceOperacoes.Soma(num1, num2)
            res.status(200).send({
                result: result
            })
        } 
        catch (error) {
            res.status(400).send({
                msg: `deu ruim mané, segue mensagem de erro: ${error.message}`
            })
        }
    }
    Subtracao(req, res) {
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2
            const result = ServiceOperacoes.Subtracao(num1, num2)
            res.status(200).send({
                result: result
            })
        } 
        catch (error) {
            res.status(400).send({
                msg: `deu ruim mané, segue mensagem de erro: ${error.message}`
            })
        }
    }
    Multiplicacao(req, res) {
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2
            const result = ServiceOperacoes.Multiplicacao(num1, num2)
            res.status(200).send({
                result: result
            })
        } 
        catch (error) {
            res.status(400).send({
                msg: `deu ruim mané, segue mensagem de erro: ${error.message}`
            })
        }
    }
    Divisao(req, res) {
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2
            const result = ServiceOperacoes.Divisao(num1, num2)
            res.status(200).send({
                result: result
            })
        } 
        catch (error) {
            res.status(400).send({
                msg: `deu ruim mané, segue mensagem de erro: ${error.message}`
            })
        }
    }
    Potencia(req, res) {
        try {
            const num1 = req.body.num1
            const num2 = req.body.num2
            const result = ServiceOperacoes.Potencia(num1, num2)
            res.status(200).send({
                result: result
            })
        } 
        catch (error) {
            res.status(400).send({
                msg: `deu ruim mané, segue mensagem de erro: ${error.message}`
            })
        }
    }
    RaizQuadrada(req, res) {
        try {
            const num1 = req.body.num1
            const result = ServiceOperacoes.RaizQuadrada(num1)
            res.status(200).send({
                result: result
            })
        } 
        catch (error) {
            res.status(400).send({
                msg: `deu ruim mané, segue mensagem de erro: ${error.message}`
            })
        }
    }
}

export default new ControllerOperacoes()