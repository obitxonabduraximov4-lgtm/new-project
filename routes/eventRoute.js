const { Router } = require('express');
const events = Router();

const eventController = require('../controller/event.controller');

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Tadbirlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /events/createEvent:
 *   post:
 *     summary: Yangi tadbir yaratish
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               release_date:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tadbir muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
events.post('/createEvent', eventController.createEvent);

/**
 * @swagger
 * /events/getEvents:
 *   get:
 *     summary: Barcha tadbirlarni olish
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Tadbirlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
events.get('/getEvents', eventController.getEvents);

/**
 * @swagger
 * /events/getEventById/{id}:
 *   get:
 *     summary: Tadbirni ID bo'yicha olish
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tadbir muvaffaqiyatli qaytarildi
 *       404:
 *         description: Tadbir topilmadi
 *       500:
 *         description: Server xatosi
 */
events.get('/getEventById/:id', eventController.getEventById);

/**
 * @swagger
 * /events/searchEvent:
 *   get:
 *     summary: Tadbirni qidirish
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tadbir topildi
 *       400:
 *         description: Noto'g'ri so'rov
 *       500:
 *         description: Server xatosi
 */
events.get('/searchEvent', eventController.searchEvents);

/**
 * @swagger
 * /events/updateEvent/{id}:
 *   put:
 *     summary: Tadbirni yangilash
 *     tags: [Events]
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
 *               start_date:
 *                 type: string
 *               finish_date:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tadbir muvaffaqiyatli yangilandi
 *       404:
 *         description: Tadbir topilmadi
 *       500:
 *         description: Server xatosi
 */
events.put('/updateEvent/:id', eventController.updateEvent);

/**
 * @swagger
 * /events/deleteEvent/{id}:
 *   delete:
 *     summary: Tadbirni o'chirish
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tadbir muvaffaqiyatli o'chirildi
 *       404:
 *         description: Tadbir topilmadi
 *       500:
 *         description: Server xatosi
 */
events.delete('/deleteEvent/:id', eventController.deleteEvent);

module.exports = events;
