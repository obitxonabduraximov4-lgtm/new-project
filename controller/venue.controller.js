const { Venue, VenuePhoto, VenueTypes, Types, Seat } = require('../models');
const { validateVenue } = require('../validation/venue.validation');

exports.createVenue = async (req, res) => {
    const { error } = validateVenue(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const venue = await Venue.create(req.body);
        res.status(201).send(venue);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getVenues = async (req, res) => {
    try {
        const venues = await Venue.findAll({
            include: [
                { model: VenuePhoto, as: 'venuePhotos' },
                { model: VenueTypes, as: 'venueTypes', include: [{ model: Types, as: 'type' }] },
            ],
        });
        res.status(200).send(venues);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getVenueById = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id, {
            include: [
                { model: VenuePhoto, as: 'venuePhotos' },
                { model: VenueTypes, as: 'venueTypes', include: [{ model: Types, as: 'type' }] },
                { model: Seat, as: 'seats' },
            ],
        });
        if (!venue) return res.status(404).send('Venue not found');
        res.status(200).send(venue);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateVenue = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id);
        if (!venue) return res.status(404).send('Venue not found');
        await venue.update(req.body);
        res.status(200).send(venue);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteVenue = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id);
        if (!venue) return res.status(404).send('Venue not found');
        const venueData = venue.toJSON();
        await venue.destroy();
        res.status(200).send(venueData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.searchVenues = async (req, res) => {
    try {
        const { Op } = require('sequelize');
        const { query } = req.query;
        if (!query) return res.status(400).send('Search query is required');
        const venues = await Venue.findAll({
            where: {
                name: { [Op.iLike]: `%${query}%` },
            },
            include: [
                { model: VenuePhoto, as: 'venuePhotos' },
            ],
        });
        res.status(200).send(venues);
    } catch (error) {
        res.status(500).send(error.message);
    }
};
