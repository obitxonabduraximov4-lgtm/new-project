const Joi = require('joi');

const validateTicket = (ticket) => {
    const schema = Joi.object({
        event_id: Joi.number().integer().required(),
        seat_id: Joi.number().integer().required(),
        price: Joi.number().precision(2).required(),
        service_fee: Joi.number().precision(2),
        status_id: Joi.number().integer(),
        ticket_type: Joi.number().integer(),
    });

    return schema.validate(ticket);
};

module.exports = { validateTicket };
