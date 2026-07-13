const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
    const Customer = sequelize.define('Customer', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        first_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        last_name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        hashed_password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true,
            },
        },
        birth_date: {
            type: DataTypes.DATEONLY,
        },
        gender: {
            type: DataTypes.SMALLINT,
        },
        lang_id: {
            type: DataTypes.SMALLINT,
        },
        hashed_refresh_token: {
            type: DataTypes.STRING,
        },
    });

    Customer.beforeSave(async (customer) => {
        if (customer.changed('hashed_password')) {
            customer.hashed_password = await bcrypt.hash(customer.hashed_password, 10);
        }
    });

    Customer.associate = (models) => {
        Customer.belongsTo(models.Lang, {
            foreignKey: 'lang_id',
            as: 'lang',
        });
        Customer.hasMany(models.CustomerCard, {
            foreignKey: 'customer_id',
            as: 'customerCards',
        });
        Customer.hasMany(models.CustomerAddress, {
            foreignKey: 'customer_id',
            as: 'customerAddresses',
        });
        Customer.hasMany(models.Cart, {
            foreignKey: 'customer_id',
            as: 'carts',
        });
    };

    return Customer;
};
