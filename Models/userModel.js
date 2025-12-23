'use strict'
const {Model} = require('sequelize')
const bcrypt = require('bcryptjs');
const attendanceModel = require('./attendanceModel');

module.exports = (seq, Datatypes) =>{
    class User extends Model {
        static associate({Enrollment,Course,Session,Attendance}) {
            // define association here
            User.belongsToMany(Course, { 
                through: Enrollment,
                foreignKey: 'userId', // The Foreign key of this model
                otherKey: 'courseId', // The Foreign key of the other model
                as : 'courses' 
            });

            User.belongsToMany(Session,{
                through:Attendance,
                foreignKey:'userId',
                otherKey:'sessionId',
                as:'attendances'
            })
        }

        toJSON(){
            return {...this.get()}
        }
    }
    // Remove Email
    User.init({
        id:{
            type:Datatypes.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name: {
            type: Datatypes.STRING,
            allowNull: false,
            validate:{
                notNull:{msg:'Name is required'},
                len:{args:[3,50], msg:'Name must be between 3 and 50 characters'}
            }
        },
        grade:{
            type: Datatypes.INTEGER,
            allowNull: false,
            validate:{
                notNull:{msg:'Grade must be between 6 and 12'},
                min:{args:6, msg:'Grade must be at least 6 (Prep 1)'},
                max:{args:12, msg:'Grade must be at most 12 (Sec 3)'}
            }
        },
        phoneNumber:{
            type: Datatypes.STRING,
            allowNull: false,
            // unique: true,
            validate:{
                notNull:{msg:'Phone number is required'},
                // isNumeric:{msg:'Phone number must contain only numbers'},
                len:{args:[11,11],msg:'Phone number must be 11 digits long'}
            }
        },
        parentPhNumber:{
            type: Datatypes.STRING,
            allowNull: false,
            // unique: true,
            validate:{
                notNull:{msg:'Parent Phone number is required'},
                // isNumeric:{msg:'Parent Phone number must contain only numbers'},
                len:{args:[11,11],msg:'Parent Phone number must be 11 digits long'}
            }
        },
        // changePasswordAt:{
        //     type: Datatypes.DATE,
        //     allowNull:true
        // }

        // email: {
        //     type: Datatypes.STRING,
        //     allowNull: false,
        //     unique: true,
        //     validate: {
        //         isEmail: true
        //     }
        // },
        // password: {
        //     type: Datatypes.STRING,
        //     allowNull: false,
        //     validate: {
        //         len: [8, 20]
        //     }
        // },
        // confirmPassword:{
        //     type:Datatypes.VIRTUAL,
        //     allowNull:false,
        //     validate:{
        //         notNull:{msg:'Confirm Password is required...'},
        //         isEqual(value){
        //         if(value !== this.password){
        //             throw new Error('Passwords do not match')
        //         }
        //     }
        // }
        // },
        
        


    }, {
        sequelize: seq,
        modelName: 'User',
        tableName: 'users',
        // hooks: {
        //     beforeCreate: async (user, options) => {
        //         const salt = await bcrypt.genSalt(10)
        //         user.password = await bcrypt.hash(user.password, salt)
        //     }
        // },
        timestamps: true
    })
    return User
}
