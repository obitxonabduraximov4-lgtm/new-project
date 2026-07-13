const Joi = require('joi');

const validateVenue = (venue) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        address: Joi.string().allow('', null),
        location: Joi.string().allow('', null),
        site: Joi.string().allow('', null),
        phone: Joi.string().allow('', null),
        schema: Joi.string().allow('', null),
        region_id: Joi.number().integer(),
        district_id: Joi.number().integer(),
    });

    return schema.validate(venue);
};

module.exports = { validateVenue };
