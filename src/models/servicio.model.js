import { Model, DataTypes } from 'sequelize'

export class Servicio extends Model {}

export const initServicio = (dbConfig) => {
    Servicio.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            nombre: {
                type: DataTypes.STRING(30),
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'El nombre del servicio no puede estar vacío' },
                    len: {
                        args: [2, 30],
                        msg: 'El nombre debe tener entre 2 y 30 caracteres'
                    }
                }
            },
            descripcion: {
                type: DataTypes.STRING(200),
                allowNull: false,
                validate: {
                    notEmpty: { msg: 'La descripción no puede estar vacía' },
                    len: {
                        args: [5, 200],
                        msg: 'La descripción debe tener entre 5 y 200 caracteres'
                    }
                }
            },
            valor: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    isInt: { msg: 'El valor debe ser un número entero' },
                    min: { args: [0], msg: 'El valor no puede ser negativo' }
                }
            }
        },
        {
            sequelize: dbConfig,
            modelName: 'Servicio',
            tableName: 'servicio',
            timestamps: true,
            paranoid: true
        }
    )
}
