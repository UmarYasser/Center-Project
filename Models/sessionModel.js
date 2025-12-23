'use strict'
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class Session extends Model{
        static associate({Course,Attendance,User}){
            this.belongsTo(Course,{
                foreignKey:'courseId',
                as:'courses'
            })

            this.belongsToMany(User,{
                through:Attendance,
                otherKey:'userId',
                foreignKey:'sessionId',
                as:'users'
            })
        }
    }
    // Add Title
    Session.init({
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        title:{
            type:DataTypes.STRING,
            allowNull:false,
            validate:{
                notNull:{msg:'Session Title is required'}
            }
        },
        grade:{
            type:DataTypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Grade is required [ from 6 to 12 ]"}
            }
        },
        courseId:{
            type: DataTypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Course ID is required"}
            },
            references:{
                model:'courses',
                key:'id'
            }
        },
        price:{
            type: DataTypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Price is required"}
            }
        },
        studentFees:{
            type: DataTypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Price is required"}
            }
        }
    },{
        sequelize,
        modelName:'Session',
        tableName:'sessions',
        timestamps:true,
    })

    return Session
}