const Joi = require('joi');

const validateEvent = (event) => {
    const schema = Joi.object({
        name: Joi.string().required(),
        photo: Joi.string().allow('', null),
        start_date: Joi.string().required(),
        start_time: Joi.string().required(),
        finish_date: Joi.string().required(),
        finish_time: Joi.string().required(),
        info: Joi.string().allow('', null),
        event_type_id: Joi.number().integer(),
        human_category_id: Joi.number().integer(),
        venue_id: Joi.number().integer(),
        lang_id: Joi.number().integer(),
        release_date: Joi.string().allow('', null),
    });

    return schema.validate(event);
};

module.exports = { validateEvent };
