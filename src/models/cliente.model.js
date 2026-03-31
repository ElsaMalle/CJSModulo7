import { Model, DataTypes } from 'sequelize'

export class Cliente extends Model { }

export const initCliente = (db) => {
    Cliente.init({
        rut: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        nombre: DataTypes.STRING,
        apellido: DataTypes.STRING,
        telefono: DataTypes.STRING,
        mail: DataTypes.STRING
    }, {
        sequelize: db,
        modelName: 'Cliente',
        tableName: 'cliente',
        timestamps: false
    })
}