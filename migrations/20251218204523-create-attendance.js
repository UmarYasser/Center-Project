'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable('attendances',{
       id:{
            type:Sequelize.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        attendanceDate:{
            type:Sequelize.DATE,
            defaultValue:Sequelize.NOW
        },
        userId:{
            type:Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'User ID is required'},
            },
            references:{
                model:"users",
                key:"id"
            }
        },
        sessionId:{
            type:Sequelize.INTEGER,
            allowNull:false
            ,validate:{
                notNull:{msg:'Session ID is required'},
            },
            references:{
                model:"sessions",
                key:"id"
            }
        },
        status:{
            type:Sequelize.ENUM('pending','active','completed','cancelled'),
            defaultValue:'pending'
        }
      })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
    */
    await queryInterface.dropTable('attendances');
  }
};
