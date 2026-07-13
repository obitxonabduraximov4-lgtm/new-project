const Joi = require('joi');

const validateCustomer = (customer) => {
    const schema = Joi.object({
        first_name: Joi.string().min(2).required(),
        last_name: Joi.string().min(2).required(),
        phone: Joi.string().min(7).required(),
        hashed_password: Joi.string().min(6).required(),
        email: Joi.string().email().required(),
        birth_date: Joi.string().allow('', null),
        gender: Joi.number().integer(),
        lang_id: Joi.number().integer(),
        hashed_refresh_token: Joi.string().allow('', null),
    });

    return schema.validate(customer);
};

module.exports = { validateCustomer };
