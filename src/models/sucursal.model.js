import { Model, DataTypes } from 'sequelize'

export class Sucursal extends Model { }

export const initSucursal = (db) => {
    Sucursal.init({
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true
        },
        nombre: DataTypes.STRING,
        direccion: DataTypes.STRING,
        telefono: DataTypes.STRING
    }, {
        sequelize: db,
        modelName: 'Sucursal',
        tableName: 'sucursal',
        timestamps: false
    })
}