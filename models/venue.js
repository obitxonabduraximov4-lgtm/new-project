module.exports = (sequelize, DataTypes) => {
    const Venue = sequelize.define('Venue', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        address: {
            type: DataTypes.STRING,
        },
        location: {
            type: DataTypes.STRING,
        },
        site: {
            type: DataTypes.STRING,
        },
        phone: {
            type: DataTypes.STRING,
        },
        schema: {
            type: DataTypes.TEXT,
        },
        region_id: {
            type: DataTypes.SMALLINT,
        },
        district_id: {
            type: DataTypes.SMALLINT,
        },
    });

    Venue.associate = (models) => {
        Venue.hasMany(models.Seat, {
            foreignKey: 'venue_id',
            as: 'seats',
        });
        Venue.hasMany(models.VenuePhoto, {
            foreignKey: 'venue_id',
            as: 'venuePhotos',
        });
        Venue.hasMany(models.VenueTypes, {
            foreignKey: 'venue_id',
            as: 'venueTypes',
        });
        Venue.hasMany(models.Event, {
            foreignKey: 'venue_id',
            as: 'events',
        });
    };

    return Venue;
};




