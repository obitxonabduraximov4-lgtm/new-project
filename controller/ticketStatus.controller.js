const { TicketStatus, Ticket } = require('../models');
const { validateTicketStatus } = require('../validation/ticketStatus.validation');

exports.createTicketStatus = async (req, res) => {
    const { error } = validateTicketStatus(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    try {
        const ticketStatus = await TicketStatus.create(req.body);
        res.status(201).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getTicketStatuses = async (req, res) => {
    try {
        const ticketStatuses = await TicketStatus.findAll({
            include: [{ model: Ticket, as: 'tickets' }],
        });
        res.status(200).send(ticketStatuses);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.getTicketStatusById = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id, {
            include: [{ model: Ticket, as: 'tickets' }],
        });
        if (!ticketStatus) return res.status(404).send('TicketStatus not found');
        res.status(200).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.updateTicketStatus = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id);
        if (!ticketStatus) return res.status(404).send('TicketStatus not found');
        await ticketStatus.update(req.body);
        res.status(200).send(ticketStatus);
    } catch (error) {
        res.status(500).send(error.message);
    }
};

exports.deleteTicketStatus = async (req, res) => {
    try {
        const ticketStatus = await TicketStatus.findByPk(req.params.id);
        if (!ticketStatus) return res.status(404).send('TicketStatus not found');
        const ticketStatusData = ticketStatus.toJSON();
        await ticketStatus.destroy();
        res.status(200).send(ticketStatusData);
    } catch (error) {
        res.status(500).send(error.message);
    }
};
