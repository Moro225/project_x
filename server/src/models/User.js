import { DataTypes } from "sequelize"
import { sequelize } from "../config/db.js"

export const User = sequelize.define("User", {
    id: {type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true},
    firstName: {type: DataTypes.STRING, allowNull: false},
    lastName: {type: DataTypes.STRING},
    email: {type: DataTypes.STRING, allowNull: false, unique: true},
    password: {type: DataTypes.STRING, allowNull: false},
    phone: {type: DataTypes.STRING},
    role: {
        type: DataTypes.ENUM("client", "admin"),
        defaultValue: "client"
    },
})
