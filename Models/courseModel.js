'use strict'
const {Model} = require("sequelize")

module.exports  = (seq,Datatypes) =>{
    class Course extends Model{
        static associate({Enrollment,User,Session}){
            // define association here
            // M-M
            this.belongsToMany(User,{
                through:Enrollment,
                foreignKey:'courseId',
                otherKey:'userId',
                as:'users'
            })

            // 1-M
            this.hasMany(Session,{
                foreignKey:'courseId',
                as:'courses'
            })
        }
    }
    // Remove Description & duration
    Course.init({
        id:{
            type:Datatypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        title:{
            type:Datatypes.STRING,
            allowNull:false,
            validate:{
                notNull:{msg:'Course title is required'},
            }
        },
        teacherName:{
            type:Datatypes.STRING,
            allowNull:false,
            validate:{
                notNull:{msg:'Teacher Name is required'},
            }
        },
        grade:{
            type:Datatypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'Grade must be between 6 and 12'},
                min:{args:6, msg:'Grade must be at least 6 (Prep 1)'},
                max:{args:12, msg:'Grade must be at most 12 (Sec 3)'}
            }
        },
        price:{
            type:Datatypes.FLOAT,
            allowNull:false,
            validate:{
                notNull:{msg:'Course Price is required'},
            }
        },
        studentCapacity:{
            type:Datatypes.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'Max number of students is required'},
            }
        }
        // description:{
        //     type:Datatypes.TEXT,
        //     allowNull:false,
        //     validate:{
        //         notNull:{msg:'Course Description is required'},
        //     }
        // },
        // duration:{
        //     type:Datatypes.INTEGER,
        //     allowNull:false,
        //     validate:{
        //         notNull:{msg:'Course duration is required'},
        //     }
        // },
    },{
        sequelize:seq,
        modelName:'Course',
        tableName:'courses',
        freezeTableName:true,
        timestamps:true
    })

    return Course;
}