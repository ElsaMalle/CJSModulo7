import { Model, DataTypes } from 'sequelize'

export class Agenda extends Model {}

export const initAgenda = (dbConfig) => {
    Agenda.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            cliente_id: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'El ID del cliente es obligatorio' }
                }
            },
            peluquero_id: {
                type: DataTypes.STRING,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'El ID del peluquero es obligatorio' }
                }
            },
            sucursal_id: {
                type: DataTypes.INTEGER, // Ajustado a serial (entero)
                allowNull: false,
                validate: {
                    isInt: { msg: 'El ID de sucursal debe ser un número entero' }
                }
            },
            fecha: {
                type: DataTypes.DATEONLY,
                allowNull: false,
                validate: {
                    isDate: { msg: 'La fecha ingresada no es válida' }
                }
            },
            hora: {
                type: DataTypes.TIME,
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'La hora es obligatoria' }
                }
            },
            valor: {
                type: DataTypes.INTEGER,
                allowNull: false, // Cambiado a obligatorio según tu SQL
                validate: {
                    isInt: { msg: 'El valor debe ser un número entero' },
                    min: { args: [0], msg: 'El valor no puede ser negativo' }
                }
            }
        },
        {
            sequelize: dbConfig,
            modelName: 'Agenda',
            tableName: 'agenda',
            timestamps: true,
            paranoid: true 
        }
    )
}
