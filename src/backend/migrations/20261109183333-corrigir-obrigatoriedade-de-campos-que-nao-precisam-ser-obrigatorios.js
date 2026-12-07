'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.changeColumn('clientes', 'nome_empresa',{
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.changeColumn('clientes', 'telefone',{
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.changeColumn('clientes', 'tipo_cliente',{
      type: Sequelize.ENUM("pessoa","empresa"),
      allowNull: false,
    });
     
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.changeColumn('clientes','nome_empresa',{
      type: Sequelize.STRING,
      allowNull: false,
    })
    await queryInterface.changeColumn('clientes','telefone',{
      type: Sequelize.STRING,
      allowNull: false,
    })
    await queryInterface.changeColumn('clientes','tipo_cliente',{
      type: Sequelize.STRING,
      allowNull: true,
    })
  }
};
