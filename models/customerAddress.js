module.exports = (sequelize, DataTypes) => {
    const CustomerAddress = sequelize.define('CustomerAddress', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        customer_id: {
            type: DataTypes.BIGINT,
        },
        name: {
            type: DataTypes.STRING,
        },
        country_id: {
            type: DataTypes.SMALLINT,
        },
        region_id: {
            type: DataTypes.SMALLINT,
        },
        district_id: {
            type: DataTypes.SMALLINT,
        },
        street: {
            type: DataTypes.STRING,
        },
        house: {
            type: DataTypes.STRING,
        },
        flat: {
            type: DataTypes.SMALLINT,
        },
        location: {
            type: DataTypes.STRING,
        },
        post_index: {
            type: DataTypes.STRING,
        },
        info: {
            type: DataTypes.TEXT,
        },
    });

    CustomerAddress.associate = (models) => {
        CustomerAddress.belongsTo(models.Customer, {
            foreignKey: 'customer_id',
            as: 'customer',
        });
    };

    return CustomerAddress;
};
