const Joi = require('joi');

const validateHumanCategory = (humanCategory) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        start_age: Joi.number().integer().allow(null),
        finish_age: Joi.number().integer().allow(null),
        gender: Joi.string().valid('male', 'female', 'any').allow(null),
    });

    return schema.validate(humanCategory);
};

module.exports = { validateHumanCategory };
