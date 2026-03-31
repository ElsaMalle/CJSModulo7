import { Agenda } from "../models/agenda.model.js";
import { NotFoundError, AgendaError } from "../utils/errors.util.js";
import { Logger } from "../utils/logger.js";
import { Cliente } from "../models/cliente.model.js";
import { Peluquero } from "../models/peluquero.model.js";
import { Sucursal } from "../models/sucursal.model.js";


export class AgendaService {
    static logger = new Logger('AGENDA_SERVICE')

    static async create(data) {

        try {
            this.logger.info('Inicializando Servicio de creación de Agenda')
            const cliente = await Cliente.findByPk(data.cliente_id)
            if (!cliente) {
                throw new Error('Cliente no existe')
            }

            const peluquero = await Peluquero.findByPk(data.peluquero_id)
            if (!peluquero) {
                throw new Error('Peluquero no existe')
            }

            const sucursal = await Sucursal.findByPk(data.sucursal_id)
            if (!sucursal) {
                throw new Error('Sucursal no existe')
            }
            const { servicios, ...agendaData } = data;

            const agenda = await Agenda.create(agendaData);

            if (servicios && servicios.length > 0) {
                await agenda.setServicios(servicios);
            }

            this.logger.debug('Agenda creada con éxito', agenda)
            return await Agenda.findByPk(agenda.id, {
                include: ['Cliente', 'Peluquero', 'Sucursal', 'Servicios']
            });

        } catch (error) {
            this.logger.error(`Error al crear la agenda: ${error.message}`);
            throw new AgendaError('Error al crear la agenda', error.message)
        }
    }

    static async findAll() {
        try {
            this.logger.info('Inicializando servicio de obtención de todos las agendas')

            const agenda = await Agenda.findAll({
                include: [
                    'Cliente',
                    'Peluquero',
                    'Sucursal',
                    'Servicios'
                ],
                attributes: {
                    exclude: ['createdAt', 'updatedAt', 'deletedAt']
                }
            })

            this.logger.info('Agendas encontradas con éxito')
            return agenda
        } catch (error) {
            this.logger.error(`Error al encontrar las agendas: ${error.message}`);
            throw new AgendaError('Error al encontrar las agendas')
        }
    }

    static async findById(id) {
        try {
            this.logger.info('Inicializando servicio de obtención de agenda por ID')
            const agenda = await Agenda.findByPk(id, {
                include: ['Cliente', 'Peluquero', 'Sucursal', 'Servicios'],
                attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] }
            });

            if (!agenda) {
                this.logger.warn(`Agenda con id: ${id} no encontrada`)
                throw new NotFoundError('No pudimos encontrar la agenda', `Agenda con id: ${id} no encontrada`)
            }

            this.logger.debug('Agenda encontrada con éxito')

            return agenda
        } catch (error) {
            this.logger.error(`Error al encontrar la agenda con id: ${id} - ${error.message}`)
            throw new AgendaError('Error al encontrar la agenda')
        }
    }

    static async update(id, newData) {
        try {
            this.logger.info('Inicializando servicio de actualización de agenda por id')

            const [updateRows, [agendaUpdated]] = await Agenda.update(newData, {
                where: { id },
                returning: true,
            })

            if (updateRows === 0) {
                throw new NotFoundError(`No se encontro la agenda con el id: ${id}`)
            }
            this.logger.debug('Agenda actualizada con éxito', agendaUpdated)

            const updatedAgenda = await Agenda.findByPk(id, {
                attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
            });

            return updatedAgenda
        } catch (error) {
            this.logger.error('Error al intentar actualizar la agenda')
            throw new AgendaError('Error al actualizar la agenda')
        }
    }

    static async delete(id) {
        try {
            this.logger.info('Inicializando servicio de eliminación de agenda por id')
            this.logger.info('Buscando la agenda')
            const agenda = await Agenda.findByPk(id)

            if (!agenda) {
                this.logger.error(`No encontramos ninguna agenda con id: ${id}`)
                throw new NotFoundError(`No encontramos ninguna agenda con id: ${id}`)

            }
            this.logger.debug('Agenda encontrada y listo para eliminar')

            await agenda.destroy()
            this.logger.info('Agenda eliminada con éxito')
        } catch (error) {
            this.logger.error("Error al intentar eliminar la agenda");
            throw new AgendaError("Error al eliminar la agenda");
        }
    }

    static async restore(id) {
        try {
            this.logger.info('Buscando la agenda')
            const agenda = await Agenda.findByPk(id, { paranoid: false })

            if (!agenda) {
                this.logger.error(`No encontramos ninguna agenda con id: ${id}`)
                throw new NotFoundError(`No encontramos ninguna agenda con id: ${id}`)
            }
            this.logger.debug('Agenda encontrada y listo para restaurar')

            await agenda.restore()
            this.logger.info('Agenda restaurada con éxito')
        } catch (error) {
            this.logger.error("Error al intentar restaurar la agenda");
            throw new AgendaError("Error al restaurar la agenda");
        }
    }

}