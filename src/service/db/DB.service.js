import { dbConfig } from "../../config/db.config.js";
import { DBError } from "../../utils/errors.util.js";
import { Logger } from "../../utils/logger.js";

import { initAgenda, Agenda } from "../../models/agenda.model.js";
import { initCliente, Cliente } from "../../models/cliente.model.js";
import { initPeluquero, Peluquero } from "../../models/peluquero.model.js";
import { initSucursal, Sucursal } from "../../models/sucursal.model.js";
import { initServicio, Servicio } from "../../models/servicio.model.js";

export class DB {
    static logger = new Logger('DATABASE')

    static async init() {
        try {
            this.logger.info('Inicializando Base de Datos')

            this.logger.debug('Comenzando autenticación en DB')
            await dbConfig.authenticate();
            this.logger.debug('Autenticado con éxito en la DB')

            this.initModels(dbConfig)

            this.logger.info('Sincronizando con la Base de datos')
            await dbConfig.sync()
            this.logger.info('Sincronización completada')
        } catch (error) {
            this.logger.error('No pudimos conectarnos a la base de datos', error)
            process.exit(1)
        }
    }

    static initModels(config) {
        try {
            this.logger.info('Inicializando modelos')

            initAgenda(config)
            initCliente(config)
            initPeluquero(config)
            initSucursal(config)
            initServicio(config)

            // Relaciones
            Agenda.belongsTo(Cliente, { foreignKey: 'cliente_id', as: 'Cliente' })
            Agenda.belongsTo(Peluquero, { foreignKey: 'peluquero_id', as: 'Peluquero' })
            Agenda.belongsTo(Sucursal, { foreignKey: 'sucursal_id', as: 'Sucursal' })

            Agenda.belongsToMany(Servicio, {
                through: 'agenda_servicio',
                foreignKey: 'agenda_id',
                as: 'Servicios'
            })

            Servicio.belongsToMany(Agenda, {
                through: 'agenda_servicio',
                foreignKey: 'servicio_id'
            })

            this.logger.debug('Modelos inicializados con éxito')
        } catch (error) {
            console.error('ERROR REAL:', error);
            this.logger.error(`Error al inicializar los modelos: ${error.message}`);
            throw new DBError('Error al inicializar los modelos', error.message)
        }
    }
}