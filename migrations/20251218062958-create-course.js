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
    await queryInterface.createTable('courses',{
      id:{
            type:Sequelize.INTEGER,
            autoIncrement:true,
            primaryKey:true
        },
        title:{
            type:Sequelize.STRING,
            allowNull:false,
            validate:{
                notNull:{msg:'Course title is required'},
            }
        },
        description:{
            type:Sequelize.TEXT,
            allowNull:false,
            validate:{
                notNull:{msg:'Course Description is required'},
            }
        },
        teacherName:{
            type:Sequelize.STRING,
            allowNull:false,
            validate:{
                notNull:{msg:'Teacher Name is required'},
            }
        },
        grade:{
            type:Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'Grade must be between 6 and 12'},
                min:{args:6, msg:'Grade must be at least 6 (Prep 1)'},
                max:{args:12, msg:'Grade must be at most 12 (Sec 3)'}
            }
        },
        duration:{
            type:Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'Course duration is required'},
            }
        },
        price:{
            type:Sequelize.FLOAT,
            allowNull:false,
            validate:{
                notNull:{msg:'Course Price is required'},
            }
        },
        studentCapacity:{
            type:Sequelize.INTEGER,
            allowNull:false,
            validate:{
                notNull:{msg:'Max number of students is required'},
            }
        }
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
    */
    await queryInterface.dropTable('courses');
  }
};
