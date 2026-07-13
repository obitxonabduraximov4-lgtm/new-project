const Joi = require('joi');

const validateSeat = (seat) => {
    const schema = Joi.object({
        sector: Joi.number().integer().allow(null),
        row_number: Joi.number().integer().allow(null),
        number: Joi.number().integer().allow(null),
        venue_id: Joi.number().integer().required(),
        seat_type_id: Joi.number().integer().allow(null),
        location_in_schema: Joi.string().allow('', null),
    });

    return schema.validate(seat);
};

module.exports = { validateSeat };
