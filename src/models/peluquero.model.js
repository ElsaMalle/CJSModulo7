import { Model, DataTypes } from 'sequelize'

export class Peluquero extends Model { }

export const initPeluquero = (db) => {
    Peluquero.init({
        rut: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        nombre: DataTypes.STRING,
        apellido: DataTypes.STRING
    }, {
        sequelize: db,
        modelName: 'Peluquero',
        tableName: 'peluquero',
        timestamps: false
    })
}