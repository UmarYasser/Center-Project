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
    await queryInterface.createTable('sessions',{
              id:{
            type:Sequelize.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        grade:{
            type:Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Grade is required [ from 6 to 12 ]"}
            }
        },
        courseId:{
            type: Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Course ID is required"}
            },
            references:{
                model:"courses",
                key:"id"
            }
        },
        price:{
            type: Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Price is required"}
            }
        },
        studentFees:{
            type: Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:"Price is required"}
            }
        }
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('sessions');
  }
};
