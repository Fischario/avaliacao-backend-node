import express from 'express'
import ControllerOperacoes from '../controllers/operacoes.js'

const router = express.Router()

router.get('/operacoes', ControllerOperacoes.Lista)

router.post('/soma', ControllerOperacoes.Soma)
router.post('/sub', ControllerOperacoes.Subtracao)
router.post('/mul', ControllerOperacoes.Multiplicacao)
router.post('/div', ControllerOperacoes.Divisao)
router.post('/pot', ControllerOperacoes.Potencia)
router.post('/raiz', ControllerOperacoes.RaizQuadrada)

export default router