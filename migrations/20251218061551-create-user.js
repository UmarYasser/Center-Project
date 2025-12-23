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
    await queryInterface.createTable('users',{
      id:{
            type:Sequelize.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        name: {
            type: Sequelize.STRING,
            allowNull: false
        },
        email: {
            type: Sequelize.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        password: {
            type: Sequelize.STRING,
            allowNull: false,
            validate: {
                len: [8, 20]
            }
        },
        grade:{
          type: Sequelize.INTEGER,
          allowNull: false,
          validate:{
              notNull:{msg:'Grade must be between 6 and 12'},
              min:{args:6, msg:'Grade must be at least 6 (Prep 1)'},
              max:{args:12, msg:'Grade must be at most 12 (Sec 3)'}
          }
        },
        phoneNumber:{
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
          validate:{
              notNull:{msg:'Phone number is required'},
              isNumeric:{msg:'Phone number must contain only numbers'},
              len:{args:11,msg:'Phone number must be 11 digits long'}
          }
        },
        parentPhNumber:{
          type: Sequelize.STRING,
          allowNull: false,
          unique: true,
          validate:{
              notNull:{msg:'Parent Phone number is required'},
              isNumeric:{msg:'Parent Phone number must contain only numbers'},
              len:{args:11,msg:'Parent Phone number must be 11 digits long'}
          }
        },
        changePasswordAt:{
            type: Sequelize.DATE
        }
    })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
    */
    await queryInterface.dropTable('users');
  }
};
