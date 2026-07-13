const { HumanCategory, Event } = require('../models');
const { validateHumanCategory } = require('../validation/humanCategory.validation');

exports.createHumanCategory = async (req, res) => {
    const { error } = validateHumanCategory(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const humanCategory = await HumanCategory.create(req.body);
        res.status(201).send(humanCategory);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getHumanCategories = async (req, res) => {
    try {
        const humanCategories = await HumanCategory.findAll({
            include: [{ model: Event, as: 'events' }],
        });
        res.status(200).send(humanCategories);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getHumanCategoryById = async (req, res) => {
    try {
        const humanCategory = await HumanCategory.findByPk(req.params.id, {
            include: [{ model: Event, as: 'events' }],
        });
        if (!humanCategory) return res.status(404).send('HumanCategory not found');
        res.status(200).send(humanCategory);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateHumanCategory = async (req, res) => {
    try {
        const humanCategory = await HumanCategory.findByPk(req.params.id);
        if (!humanCategory) return res.status(404).send('HumanCategory not found');
        await humanCategory.update(req.body);
        res.status(200).send(humanCategory);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteHumanCategory = async (req, res) => {
    try {
        const humanCategory = await HumanCategory.findByPk(req.params.id);
        if (!humanCategory) return res.status(404).send('HumanCategory not found');
        const humanCategoryData = humanCategory.toJSON();
        await humanCategory.destroy();
        res.status(200).send(humanCategoryData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};
