const { Router } = require('express');
const seatTypes = Router();

const seatTypeController = require('../controller/seatType.controller');

/**
 * @swagger
 * tags:
 *   name: SeatTypes
 *   description: O'rindiq turlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /seatTypes/createSeatType:
 *   post:
 *     summary: Yangi o'rindiq turi yaratish
 *     tags: [SeatTypes]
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
 *         description: O'rindiq turi muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
seatTypes.post('/createSeatType', seatTypeController.createSeatType);

/**
 * @swagger
 * /seatTypes/getSeatTypes:
 *   get:
 *     summary: Barcha o'rindiq turlarini olish
 *     tags: [SeatTypes]
 *     responses:
 *       200:
 *         description: O'rindiq turlari ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
seatTypes.get('/getSeatTypes', seatTypeController.getSeatTypes);

/**
 * @swagger
 * /seatTypes/getSeatTypeById/{id}:
 *   get:
 *     summary: O'rindiq turini ID bo'yicha olish
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: O'rindiq turi muvaffaqiyatli qaytarildi
 *       404:
 *         description: O'rindiq turi topilmadi
 *       500:
 *         description: Server xatosi
 */
seatTypes.get('/getSeatTypeById/:id', seatTypeController.getSeatTypeById);

/**
 * @swagger
 * /seatTypes/updateSeatType/{id}:
 *   put:
 *     summary: O'rindiq turini yangilash
 *     tags: [SeatTypes]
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
 *         description: O'rindiq turi muvaffaqiyatli yangilandi
 *       404:
 *         description: O'rindiq turi topilmadi
 *       500:
 *         description: Server xatosi
 */
seatTypes.put('/updateSeatType/:id', seatTypeController.updateSeatType);

/**
 * @swagger
 * /seatTypes/deleteSeatType/{id}:
 *   delete:
 *     summary: O'rindiq turini o'chirish
 *     tags: [SeatTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: O'rindiq turi muvaffaqiyatli o'chirildi
 *       404:
 *         description: O'rindiq turi topilmadi
 *       500:
 *         description: Server xatosi
 */
seatTypes.delete('/deleteSeatType/:id', seatTypeController.deleteSeatType);

module.exports = seatTypes;
