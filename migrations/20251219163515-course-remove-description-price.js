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
    await queryInterface.removeColumn('courses','description');
    await queryInterface.removeColumn('courses','duration');
    await queryInterface.addColumn('sessions','title',{
        type:Sequelize.STRING,
        allowNull:false,
        validate:{
            notNull:{msg:'Session Title is required'}
        }
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.addColumn('courses','description',{
        type:Sequelize.TEXT,
        allowNull:false,
        validate:{
            notNull:{msg:'Course Description is required'},
        }
    });
    await queryInterface.addColumn('courses','duration',{
        type:Sequelize.INTEGER,
        allowNull:false,
        validate:{

            notNull:{msg:'Course Duration is required'},
        }
    });
    await queryInterface.removeColumn('sessions','title');
  }
};
