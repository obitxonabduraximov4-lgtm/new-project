const Joi = require('joi');

const validateCustomerAddress = (customerAddress) => {
    const schema = Joi.object({
        customer_id: Joi.number().integer().required(),
        name: Joi.string().allow('', null),
        country_id: Joi.number().integer().allow(null),
        region_id: Joi.number().integer().allow(null),
        district_id: Joi.number().integer().allow(null),
        street: Joi.string().allow('', null),
        house: Joi.string().allow('', null),
        flat: Joi.number().integer().allow(null),
        location: Joi.string().allow('', null),
        post_index: Joi.string().allow('', null),
        info: Joi.string().allow('', null),
    });

    return schema.validate(customerAddress);
};

module.exports = { validateCustomerAddress };
