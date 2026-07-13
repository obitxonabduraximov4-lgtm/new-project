const Joi = require('joi');

const validateVenueTypes = (venueTypes) => {
    const schema = Joi.object({
        venue_id: Joi.number().integer().required(),
        type_id: Joi.number().integer().required(),
    });

    return schema.validate(venueTypes);
};

module.exports = { validateVenueTypes };
