const { Router } = require('express');
const eventTypes = Router();

const eventTypeController = require('../controller/eventType.controller');

/**
 * @swagger
 * tags:
 *   name: EventTypes
 *   description: Tadbir turlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /eventTypes/createEventType:
 *   post:
 *     summary: Yangi tadbir turi yaratish
 *     tags: [EventTypes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               parent_event_type_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Tadbir turi muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
eventTypes.post('/createEventType', eventTypeController.createEventType);

/**
 * @swagger
 * /eventTypes/getEventTypes:
 *   get:
 *     summary: Barcha tadbir turlarini olish
 *     tags: [EventTypes]
 *     responses:
 *       200:
 *         description: Tadbir turlari ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
eventTypes.get('/getEventTypes', eventTypeController.getEventTypes);

/**
 * @swagger
 * /eventTypes/getEventTypeById/{id}:
 *   get:
 *     summary: Tadbir turini ID bo'yicha olish
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tadbir turi muvaffaqiyatli qaytarildi
 *       404:
 *         description: Tadbir turi topilmadi
 *       500:
 *         description: Server xatosi
 */
eventTypes.get('/getEventTypeById/:id', eventTypeController.getEventTypeById);

/**
 * @swagger
 * /eventTypes/updateEventType/{id}:
 *   put:
 *     summary: Tadbir turini yangilash
 *     tags: [EventTypes]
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
 *         description: Tadbir turi muvaffaqiyatli yangilandi
 *       404:
 *         description: Tadbir turi topilmadi
 *       500:
 *         description: Server xatosi
 */
eventTypes.put('/updateEventType/:id', eventTypeController.updateEventType);

/**
 * @swagger
 * /eventTypes/deleteEventType/{id}:
 *   delete:
 *     summary: Tadbir turini o'chirish
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tadbir turi muvaffaqiyatli o'chirildi
 *       404:
 *         description: Tadbir turi topilmadi
 *       500:
 *         description: Server xatosi
 */
eventTypes.delete('/deleteEventType/:id', eventTypeController.deleteEventType);

module.exports = eventTypes;
