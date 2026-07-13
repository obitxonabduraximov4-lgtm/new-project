const Joi = require('joi');

const validateBooking = (booking) => {
    const schema = Joi.object({
        cart_id: Joi.number().integer().required(),
        payment_method_id: Joi.number().integer(),
        delivery_method_id: Joi.number().integer(),
        discount_coupon_id: Joi.number().integer(),
        status_id: Joi.number().integer(),
    });

    return schema.validate(booking);
};

module.exports = { validateBooking };
