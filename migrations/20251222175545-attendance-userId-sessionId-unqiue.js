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
    // 3 params: fields: [userid,sessionid] | type: unique | name:'userId_sessionId_unqiue'
    await queryInterface.addConstraint('attendances',{
      fields:['userId','sessionId'],
      type:'unique',
      name:'userId_sessionId_unique'
    })
  },
  
  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeConstraint('attendances','userId_sessionId_unique')
  }
};
