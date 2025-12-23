'use strict';
// For console logging info from the db, the up fn can be removed
// For a new inspection ==> No down fn so db:migrate:undo doesn't do anything
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    try{
      const indexes = await queryInterface.showIndex('attendances')
      console.log('Index info for enrollments table:', JSON.stringify(indexes, null, 2))
    }catch(err){
      console.error('Failed to fetch indexes for attendances:', err.message || err)
    }
  }, // ⭐Needs to be reverted

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
