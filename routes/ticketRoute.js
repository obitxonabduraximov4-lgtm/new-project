const { Router } = require('express');
const tickets = Router();

const ticketController = require('../controller/ticket.controller');

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Chiptalarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /tickets/createTicket:
 *   post:
 *     summary: Yangi chipta yaratish
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: integer
 *               seat_id:
 *                 type: integer
 *               price:
 *                 type: number
 *               service_fee:
 *                 type: number
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Chipta muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
tickets.post('/createTicket', ticketController.createTicket);

/**
 * @swagger
 * /tickets/getTickets:
 *   get:
 *     summary: Barcha chiptalarni olish
 *     tags: [Tickets]
 *     responses:
 *       200:
 *         description: Chiptalar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
tickets.get('/getTickets', ticketController.getTickets);

/**
 * @swagger
 * /tickets/getTicketById/{id}:
 *   get:
 *     summary: Chiptani ID bo'yicha olish
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Chipta muvaffaqiyatli qaytarildi
 *       404:
 *         description: Chipta topilmadi
 *       500:
 *         description: Server xatosi
 */
tickets.get('/getTicketById/:id', ticketController.getTicketById);

/**
 * @swagger
 * /tickets/updateTicket/{id}:
 *   put:
 *     summary: Chiptani yangilash
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               price:
 *                 type: number
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Chipta muvaffaqiyatli yangilandi
 *       404:
 *         description: Chipta topilmadi
 *       500:
 *         description: Server xatosi
 */
tickets.put('/updateTicket/:id', ticketController.updateTicket);

/**
 * @swagger
 * /tickets/deleteTicket/{id}:
 *   delete:
 *     summary: Chiptani o'chirish
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Chipta muvaffaqiyatli o'chirildi
 *       404:
 *         description: Chipta topilmadi
 *       500:
 *         description: Server xatosi
 */
tickets.delete('/deleteTicket/:id', ticketController.deleteTicket);

module.exports = tickets;
