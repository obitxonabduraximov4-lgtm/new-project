module.exports = (sequelize, DataTypes) => {
    const Seat = sequelize.define('Seat', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        sector: {
            type: DataTypes.SMALLINT,
        },
        row_number: {
            type: DataTypes.SMALLINT,
        },
        number: {
            type: DataTypes.SMALLINT,
        },
        venue_id: {
            type: DataTypes.BIGINT,
        },
        seat_type_id: {
            type: DataTypes.SMALLINT,
        },
        location_in_schema: {
            type: DataTypes.TEXT,
        },
    });

    Seat.associate = (models) => {
        Seat.belongsTo(models.Venue, {
            foreignKey: 'venue_id',
            as: 'venue',
        });
        Seat.belongsTo(models.SeatType, {
            foreignKey: 'seat_type_id',
            as: 'seatType',
        });
        Seat.hasMany(models.Ticket, {
            foreignKey: 'seat_id',
            as: 'tickets',
        });
    };

    return Seat;
};
