const Joi = require('joi');

const validateCart = (cart) => {
    const schema = Joi.object({
        customer_id: Joi.number().integer().required(),
        status_id: Joi.number().integer(),
    });

    return schema.validate(cart);
};

module.exports = { validateCart };
