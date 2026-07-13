const { CustomerAddress, Customer } = require('../models');
const { validateCustomerAddress } = require('../validation/customerAddress.validation');

exports.createCustomerAddress = async (req, res) => {
    const { error } = validateCustomerAddress(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const customerAddress = await CustomerAddress.create(req.body);
        res.status(201).send(customerAddress);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCustomerAddresses = async (req, res) => {
    try {
        const customerAddresses = await CustomerAddress.findAll({
            include: [{ model: Customer, as: 'customer' }],
        });
        res.status(200).send(customerAddresses);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getCustomerAddressById = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id, {
            include: [{ model: Customer, as: 'customer' }],
        });
        if (!customerAddress) return res.status(404).send('CustomerAddress not found');
        res.status(200).send(customerAddress);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateCustomerAddress = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id);
        if (!customerAddress) return res.status(404).send('CustomerAddress not found');
        await customerAddress.update(req.body);
        res.status(200).send(customerAddress);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteCustomerAddress = async (req, res) => {
    try {
        const customerAddress = await CustomerAddress.findByPk(req.params.id);
        if (!customerAddress) return res.status(404).send('CustomerAddress not found');
        const customerAddressData = customerAddress.toJSON();
        await customerAddress.destroy();
        res.status(200).send(customerAddressData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};
