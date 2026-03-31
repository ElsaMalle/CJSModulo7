import { Router } from 'express'
import { AgendaController } from '../controller/Agenda.controller.js';

const router = Router();

router.post('/agenda', AgendaController.create)
router.get('/agenda', AgendaController.findAll)
router.get('/agenda/:id', AgendaController.findById)
router.put('/agenda/:id', AgendaController.update)
router.delete('/agenda/:id', AgendaController.delete)
router.patch('/agenda/:id', AgendaController.restore)

export default router