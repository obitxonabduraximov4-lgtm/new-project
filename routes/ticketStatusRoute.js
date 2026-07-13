const { Router } = require('express');
const ticketStatuses = Router();

const ticketStatusController = require('../controller/ticketStatus.controller');

/**
 * @swagger
 * tags:
 *   name: TicketStatuses
 *   description: Chipta statuslarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /ticketStatuses/createTicketStatus:
 *   post:
 *     summary: Yangi chipta statusi yaratish
 *     tags: [TicketStatuses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Status muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
ticketStatuses.post('/createTicketStatus', ticketStatusController.createTicketStatus);

/**
 * @swagger
 * /ticketStatuses/getTicketStatuses:
 *   get:
 *     summary: Barcha chipta statuslarini olish
 *     tags: [TicketStatuses]
 *     responses:
 *       200:
 *         description: Statuslar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
ticketStatuses.get('/getTicketStatuses', ticketStatusController.getTicketStatuses);

/**
 * @swagger
 * /ticketStatuses/getTicketStatusById/{id}:
 *   get:
 *     summary: Chipta statusini ID bo'yicha olish
 *     tags: [TicketStatuses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status muvaffaqiyatli qaytarildi
 *       404:
 *         description: Status topilmadi
 *       500:
 *         description: Server xatosi
 */
ticketStatuses.get('/getTicketStatusById/:id', ticketStatusController.getTicketStatusById);

/**
 * @swagger
 * /ticketStatuses/updateTicketStatus/{id}:
 *   put:
 *     summary: Chipta statusini yangilash
 *     tags: [TicketStatuses]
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
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Status muvaffaqiyatli yangilandi
 *       404:
 *         description: Status topilmadi
 *       500:
 *         description: Server xatosi
 */
ticketStatuses.put('/updateTicketStatus/:id', ticketStatusController.updateTicketStatus);

/**
 * @swagger
 * /ticketStatuses/deleteTicketStatus/{id}:
 *   delete:
 *     summary: Chipta statusini o'chirish
 *     tags: [TicketStatuses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Status muvaffaqiyatli o'chirildi
 *       404:
 *         description: Status topilmadi
 *       500:
 *         description: Server xatosi
 */
ticketStatuses.delete('/deleteTicketStatus/:id', ticketStatusController.deleteTicketStatus);

module.exports = ticketStatuses;
