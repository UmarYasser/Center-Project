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
    await queryInterface.createTable('enrollments',{
        id:{
            type:Sequelize.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        enrollmentDate:{
            type:Sequelize.DATE,
            defaultValue:Sequelize.NOW
        },
        userId:{
            type:Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'User ID is required'},
            },
            references:{ // Enter tablename not modelname in model
                model:"users",
                key:"id"
            }
        },
        courseId:{
            type:Sequelize.INTEGER,
            allowNull:false
            ,validate:{
                notNull:{msg:'Course ID is required'},
            },
            references:{
                model:"courses",
                key:"id"
            }
        },
        status:{
            type:Sequelize.ENUM('pending','active','completed','cancelled'),
            defaultValue:'pending'
        },
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
    */
    await queryInterface.dropTable('enrollments');
  }
};
