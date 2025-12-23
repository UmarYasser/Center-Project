'use strict'
const {Model} = require("sequelize")

module.exports  = (seq,Datatypes) =>{
    class Enrollment extends Model{
        static associate({User,Course}){
            // A row in enrollment table represnets one link bet models
            // so the userId references one user instance, same for courseId
            this.belongsTo(User,{foreignKey:'userId',as:'users'})
            this.belongsTo(Course,{foreignKey:'courseId',as:'courses'})
        }
    }

    Enrollment.init({
        id:{
            type:Datatypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        enrollmentDate:{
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
        courseId:{
            type:Datatypes.INTEGER,
            allowNull:false
            ,validate:{
                notNull:{msg:'Course ID is required'},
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
        modelName:'Enrollment',
        tableName:'enrollments',
        timestamps:true,
        indexes:[
            { // Prevents duplicate enrollments
                unique:true,
                fields:['userId','courseId']
            }
        ]
    }
)
    return Enrollment;
}