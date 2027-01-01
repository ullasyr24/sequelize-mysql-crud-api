
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('testdb', 'root', 'dolphin@321', {
    host: 'localhost',
    port: 3307,
    dialect: 'mysql',
    dialectOptions: {
        allowPublicKeyRetrieval: true
    }
});


(async () => {
    try {
        await sequelize.authenticate();
        console.log("Connection to the Database has been created");
    } catch (error) {
        console.log(error);
    }
})();

module.exports = sequelize;
