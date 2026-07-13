const { Router } = require('express');
const bookings = Router();

const bookingController = require('../controller/booking.controller');

/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: Buyurtmalarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /bookings/createBooking:
 *   post:
 *     summary: Yangi buyurtma yaratish
 *     tags: [Bookings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: integer
 *               payment_method_id:
 *                 type: integer
 *               delivery_method_id:
 *                 type: integer
 *               discount_coupon_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Buyurtma muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
bookings.post('/createBooking', bookingController.createBooking);

/**
 * @swagger
 * /bookings/getBookings:
 *   get:
 *     summary: Barcha buyurtmalarni olish
 *     tags: [Bookings]
 *     responses:
 *       200:
 *         description: Buyurtmalar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
bookings.get('/getBookings', bookingController.getBookings);

/**
 * @swagger
 * /bookings/getBookingById/{id}:
 *   get:
 *     summary: Buyurtmani ID bo'yicha olish
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Buyurtma muvaffaqiyatli qaytarildi
 *       404:
 *         description: Buyurtma topilmadi
 *       500:
 *         description: Server xatosi
 */
bookings.get('/getBookingById/:id', bookingController.getBookingById);

/**
 * @swagger
 * /bookings/updateBooking/{id}:
 *   put:
 *     summary: Buyurtmani yangilash
 *     tags: [Bookings]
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
 *               payment_method_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Buyurtma muvaffaqiyatli yangilandi
 *       404:
 *         description: Buyurtma topilmadi
 *       500:
 *         description: Server xatosi
 */
bookings.put('/updateBooking/:id', bookingController.updateBooking);

/**
 * @swagger
 * /bookings/deleteBooking/{id}:
 *   delete:
 *     summary: Buyurtmani o'chirish
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Buyurtma muvaffaqiyatli o'chirildi
 *       404:
 *         description: Buyurtma topilmadi
 *       500:
 *         description: Server xatosi
 */
bookings.delete('/deleteBooking/:id', bookingController.deleteBooking);

module.exports = bookings;
