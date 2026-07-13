const { Router } = require('express');
const seats = Router();

const seatController = require('../controller/seat.controller');

/**
 * @swagger
 * tags:
 *   name: Seats
 *   description: O'rindiqlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /seats/createSeat:
 *   post:
 *     summary: Yangi o'rindiq yaratish
 *     tags: [Seats]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: O'rindiq muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
seats.post('/createSeat', seatController.createSeat);

/**
 * @swagger
 * /seats/getSeats:
 *   get:
 *     summary: Barcha o'rindiqlarni olish
 *     tags: [Seats]
 *     responses:
 *       200:
 *         description: O'rindiqlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
seats.get('/getSeats', seatController.getSeats);

/**
 * @swagger
 * /seats/getSeatById/{id}:
 *   get:
 *     summary: O'rindiqni ID bo'yicha olish
 *     tags: [Seats]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: O'rindiq muvaffaqiyatli qaytarildi
 *       404:
 *         description: O'rindiq topilmadi
 *       500:
 *         description: Server xatosi
 */
seats.get('/getSeatById/:id', seatController.getSeatById);

/**
 * @swagger
 * /seats/updateSeat/{id}:
 *   put:
 *     summary: O'rindiqni yangilash
 *     tags: [Seats]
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
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *     responses:
 *       200:
 *         description: O'rindiq muvaffaqiyatli yangilandi
 *       404:
 *         description: O'rindiq topilmadi
 *       500:
 *         description: Server xatosi
 */
seats.put('/updateSeat/:id', seatController.updateSeat);

/**
 * @swagger
 * /seats/deleteSeat/{id}:
 *   delete:
 *     summary: O'rindiqni o'chirish
 *     tags: [Seats]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: O'rindiq muvaffaqiyatli o'chirildi
 *       404:
 *         description: O'rindiq topilmadi
 *       500:
 *         description: Server xatosi
 */
seats.delete('/deleteSeat/:id', seatController.deleteSeat);

module.exports = seats;
