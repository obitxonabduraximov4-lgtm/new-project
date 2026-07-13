const Joi = require('joi');

const validateCustomerCard = (customerCard) => {
    const schema = Joi.object({
        customer_id: Joi.number().integer().required(),
        name: Joi.string().required(),
        phone: Joi.string().allow('', null),
        number: Joi.string().required(),
        year: Joi.string().allow('', null),
        month: Joi.string().allow('', null),
        is_active: Joi.boolean(),
        is_main: Joi.boolean(),
    });

    return schema.validate(customerCard);
};

module.exports = { validateCustomerCard };
