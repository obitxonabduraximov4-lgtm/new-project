const { Router } = require('express');
const carts = Router();

const cartController = require('../controller/cart.controller');

/**
 * @swagger
 * tags:
 *   name: Carts
 *   description: Savatlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /carts/createCart:
 *   post:
 *     summary: Yangi savat yaratish
 *     tags: [Carts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Savat muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
carts.post('/createCart', cartController.createCart);

/**
 * @swagger
 * /carts/getCarts:
 *   get:
 *     summary: Barcha savatlarni olish
 *     tags: [Carts]
 *     responses:
 *       200:
 *         description: Savatlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
carts.get('/getCarts', cartController.getCarts);

/**
 * @swagger
 * /carts/getCartById/{id}:
 *   get:
 *     summary: Savatni ID bo'yicha olish
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Savat muvaffaqiyatli qaytarildi
 *       404:
 *         description: Savat topilmadi
 *       500:
 *         description: Server xatosi
 */
carts.get('/getCartById/:id', cartController.getCartById);

/**
 * @swagger
 * /carts/updateCart/{id}:
 *   put:
 *     summary: Savatni yangilash
 *     tags: [Carts]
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
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Savat muvaffaqiyatli yangilandi
 *       404:
 *         description: Savat topilmadi
 *       500:
 *         description: Server xatosi
 */
carts.put('/updateCart/:id', cartController.updateCart);

/**
 * @swagger
 * /carts/deleteCart/{id}:
 *   delete:
 *     summary: Savatni o'chirish
 *     tags: [Carts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Savat muvaffaqiyatli o'chirildi
 *       404:
 *         description: Savat topilmadi
 *       500:
 *         description: Server xatosi
 */
carts.delete('/deleteCart/:id', cartController.deleteCart);

module.exports = carts;
