module.exports = (sequelize, DataTypes) => {
    const Cart = sequelize.define('Cart', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        customer_id: {
            type: DataTypes.BIGINT,
        },
        status_id: {
            type: DataTypes.SMALLINT,
        },
    });

    Cart.associate = (models) => {
        Cart.belongsTo(models.Customer, {
            foreignKey: 'customer_id',
            as: 'customer',
        });
        Cart.hasMany(models.CartItem, {
            foreignKey: 'cart_id',
            as: 'cartItems',
        });
        Cart.hasOne(models.Booking, {
            foreignKey: 'cart_id',
            as: 'booking',
        });
    };

    return Cart;
};
