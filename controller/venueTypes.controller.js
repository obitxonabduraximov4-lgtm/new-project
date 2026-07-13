const { VenueTypes, Venue, Types } = require('../models');
const { validateVenueTypes } = require('../validation/venueTypes.validation');

exports.createVenueType = async (req, res) => {
    const { error } = validateVenueTypes(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const venueType = await VenueTypes.create(req.body);
        res.status(201).send(venueType);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getVenueTypes = async (req, res) => {
    try {
        const venueTypes = await VenueTypes.findAll({
            include: [
                { model: Venue, as: 'venue' },
                { model: Types, as: 'type' },
            ],
        });
        res.status(200).send(venueTypes);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getVenueTypeById = async (req, res) => {
    try {
        const venueType = await VenueTypes.findByPk(req.params.id, {
            include: [
                { model: Venue, as: 'venue' },
                { model: Types, as: 'type' },
            ],
        });
        if (!venueType) return res.status(404).send('VenueType not found');
        res.status(200).send(venueType);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateVenueType = async (req, res) => {
    try {
        const venueType = await VenueTypes.findByPk(req.params.id);
        if (!venueType) return res.status(404).send('VenueType not found');
        await venueType.update(req.body);
        res.status(200).send(venueType);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteVenueType = async (req, res) => {
    try {
        const venueType = await VenueTypes.findByPk(req.params.id);
        if (!venueType) return res.status(404).send('VenueType not found');
        const venueTypeData = venueType.toJSON();
        await venueType.destroy();
        res.status(200).send(venueTypeData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};
