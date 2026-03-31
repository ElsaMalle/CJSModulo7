import { AgendaService } from "../service/Agenda.service.js";



export class AgendaController{
    static async create(req, res, next) {
        try {
            const data = await AgendaService.create(req.body)
            res.status(201).json({
                message: 'Agenda Creada con éxito',
                statusCode: 201,
                data
            })
        } catch (error) {
            next(error)
        }
    }

    static async findAll(req, res, next) {
        try {
            const data = await AgendaService.findAll()
            res.status(200).json({
                message: 'Agendas encontradas con éxito',
                statusCode: 200,
                data
            })
        } catch (error) {
            next(error)
        }
    }

    static async findById(req, res, next) {
        try {
            const data = await AgendaService.findById(req.params.id)
            res.status(200).json({
                message: 'Agenda encontrada con éxito',
                statusCode: 200,
                data
            })
        } catch (error) {
            next(error)
        }
    }

    static async update(req, res, next) {
        try {
            const data = await AgendaService.update(req.params.id, req.body)
            res.status(200).json({
                message: 'Agenda actualizada con éxito',
                statusCode: 200,
                data
            })
        } catch (error) {
            next(error)
        }
    }

    static async delete(req, res, next) {
        try {
            await AgendaService.delete(req.params.id)
            res.status(200).json({
                message: 'Agenda eliminada con éxito',
                statusCode: 200
            })
        } catch (error) {
            next(error)
        }
    }

    static async restore(req, res, next) {
        try {
            await AgendaService.restore(req.params.id)
            res.status(200).json({
                message: 'Agenda restaurada con éxito',
                statusCode: 200
            })
        } catch (error) {
            next(error)
        }
    }

}