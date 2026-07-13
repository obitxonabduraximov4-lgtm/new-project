const { Router } = require('express');
const paymentMethods = Router();

const paymentMethodController = require('../controller/paymentMethod.controller');

/**
 * @swagger
 * tags:
 *   name: PaymentMethods
 *   description: To'lov usullarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /paymentMethods/createPaymentMethod:
 *   post:
 *     summary: Yangi to'lov usuli yaratish
 *     tags: [PaymentMethods]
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
 *         description: To'lov usuli muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
paymentMethods.post('/createPaymentMethod', paymentMethodController.createPaymentMethod);

/**
 * @swagger
 * /paymentMethods/getPaymentMethods:
 *   get:
 *     summary: Barcha to'lov usullarini olish
 *     tags: [PaymentMethods]
 *     responses:
 *       200:
 *         description: To'lov usullari ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
paymentMethods.get('/getPaymentMethods', paymentMethodController.getPaymentMethods);

/**
 * @swagger
 * /paymentMethods/getPaymentMethodById/{id}:
 *   get:
 *     summary: To'lov usulini ID bo'yicha olish
 *     tags: [PaymentMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: To'lov usuli muvaffaqiyatli qaytarildi
 *       404:
 *         description: To'lov usuli topilmadi
 *       500:
 *         description: Server xatosi
 */
paymentMethods.get('/getPaymentMethodById/:id', paymentMethodController.getPaymentMethodById);

/**
 * @swagger
 * /paymentMethods/updatePaymentMethod/{id}:
 *   put:
 *     summary: To'lov usulini yangilash
 *     tags: [PaymentMethods]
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
 *         description: To'lov usuli muvaffaqiyatli yangilandi
 *       404:
 *         description: To'lov usuli topilmadi
 *       500:
 *         description: Server xatosi
 */
paymentMethods.put('/updatePaymentMethod/:id', paymentMethodController.updatePaymentMethod);

/**
 * @swagger
 * /paymentMethods/deletePaymentMethod/{id}:
 *   delete:
 *     summary: To'lov usulini o'chirish
 *     tags: [PaymentMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: To'lov usuli muvaffaqiyatli o'chirildi
 *       404:
 *         description: To'lov usuli topilmadi
 *       500:
 *         description: Server xatosi
 */
paymentMethods.delete('/deletePaymentMethod/:id', paymentMethodController.deletePaymentMethod);

module.exports = paymentMethods;
