const { Router } = require('express');
const deliveryMethods = Router();

const deliveryMethodController = require('../controller/deliveryMethod.controller');

/**
 * @swagger
 * tags:
 *   name: DeliveryMethods
 *   description: Yetkazib berish usullarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /deliveryMethods/createDeliveryMethod:
 *   post:
 *     summary: Yangi yetkazib berish usuli yaratish
 *     tags: [DeliveryMethods]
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
 *         description: Yetkazib berish usuli muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
deliveryMethods.post('/createDeliveryMethod', deliveryMethodController.createDeliveryMethod);

/**
 * @swagger
 * /deliveryMethods/getDeliveryMethods:
 *   get:
 *     summary: Barcha yetkazib berish usullarini olish
 *     tags: [DeliveryMethods]
 *     responses:
 *       200:
 *         description: Usullar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
deliveryMethods.get('/getDeliveryMethods', deliveryMethodController.getDeliveryMethods);

/**
 * @swagger
 * /deliveryMethods/getDeliveryMethodById/{id}:
 *   get:
 *     summary: Yetkazib berish usulini ID bo'yicha olish
 *     tags: [DeliveryMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usul muvaffaqiyatli qaytarildi
 *       404:
 *         description: Usul topilmadi
 *       500:
 *         description: Server xatosi
 */
deliveryMethods.get('/getDeliveryMethodById/:id', deliveryMethodController.getDeliveryMethodById);

/**
 * @swagger
 * /deliveryMethods/updateDeliveryMethod/{id}:
 *   put:
 *     summary: Yetkazib berish usulini yangilash
 *     tags: [DeliveryMethods]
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
 *         description: Usul muvaffaqiyatli yangilandi
 *       404:
 *         description: Usul topilmadi
 *       500:
 *         description: Server xatosi
 */
deliveryMethods.put('/updateDeliveryMethod/:id', deliveryMethodController.updateDeliveryMethod);

/**
 * @swagger
 * /deliveryMethods/deleteDeliveryMethod/{id}:
 *   delete:
 *     summary: Yetkazib berish usulini o'chirish
 *     tags: [DeliveryMethods]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usul muvaffaqiyatli o'chirildi
 *       404:
 *         description: Usul topilmadi
 *       500:
 *         description: Server xatosi
 */
deliveryMethods.delete('/deleteDeliveryMethod/:id', deliveryMethodController.deleteDeliveryMethod);

module.exports = deliveryMethods;
