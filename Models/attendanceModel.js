'use strict'
const {Model} = require("sequelize")

module.exports  = (seq,Datatypes) =>{
    class Attendance extends Model{
        static associate({User,Session}){
            // A row in attendaces table represnets one link bet models
            // so the userId references one user instance, same for courseId
            this.belongsTo(User,{foreignKey:'userId',as:'users'})
            this.belongsTo(Session,{foreignKey:'sessionId',as:'sessions'})
        }
    }

    Attendance.init({
        id:{
            type:Datatypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        }, 
        attendanceDate:{
            type:Datatypes.DATE,
            defaultValue:Datatypes.NOW
        },
        userId:{
            type:Datatypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'User ID is required'},
            },
            references:{
                model:"User",
                key:"id"
            }
        },
        sessionId:{
            type:Datatypes.INTEGER,
            allowNull:false
            ,validate:{
                notNull:{msg:'Session ID is required'},
            },
            references:{
                model:"Session",
                key:"id"
            }
        },
        status:{
            type:Datatypes.ENUM('pending','active','completed','cancelled'),
            defaultValue:'pending'
        },
        // GPA:{
        //     type: Datatypes.INTEGER,
        //     allowNull:true,
        //     validate:{
        //         min:{args:0, msg:'GPA must be at least 0'},
        //         max:{args:100, msg:'GPA must be at most 100'}
        //     }
        // },
        
    },{
        sequelize:seq,
        modelName:'Attendance',
        tableName:'attendances',
        timestamps:true,
        indexes:[
            { // Prevents duplicate attendacess
                unique:true,
                fields:['userId','courseId']
            }
        ]
    }
)
    return Attendance;
}