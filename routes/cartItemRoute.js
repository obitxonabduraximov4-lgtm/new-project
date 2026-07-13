const { Router } = require('express');
const cartItems = Router();

const cartItemController = require('../controller/cartItem.controller');

/**
 * @swagger
 * tags:
 *   name: CartItems
 *   description: Savat elementlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /cartItems/createCartItem:
 *   post:
 *     summary: Yangi savat elementi yaratish
 *     tags: [CartItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Savat elementi muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
cartItems.post('/createCartItem', cartItemController.createCartItem);

/**
 * @swagger
 * /cartItems/getCartItems:
 *   get:
 *     summary: Barcha savat elementlarini olish
 *     tags: [CartItems]
 *     responses:
 *       200:
 *         description: Savat elementlari ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
cartItems.get('/getCartItems', cartItemController.getCartItems);

/**
 * @swagger
 * /cartItems/getCartItemById/{id}:
 *   get:
 *     summary: Savat elementini ID bo'yicha olish
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Savat elementi muvaffaqiyatli qaytarildi
 *       404:
 *         description: Savat elementi topilmadi
 *       500:
 *         description: Server xatosi
 */
cartItems.get('/getCartItemById/:id', cartItemController.getCartItemById);

/**
 * @swagger
 * /cartItems/updateCartItem/{id}:
 *   put:
 *     summary: Savat elementini yangilash
 *     tags: [CartItems]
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
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Savat elementi muvaffaqiyatli yangilandi
 *       404:
 *         description: Savat elementi topilmadi
 *       500:
 *         description: Server xatosi
 */
cartItems.put('/updateCartItem/:id', cartItemController.updateCartItem);

/**
 * @swagger
 * /cartItems/deleteCartItem/{id}:
 *   delete:
 *     summary: Savat elementini o'chirish
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Savat elementi muvaffaqiyatli o'chirildi
 *       404:
 *         description: Savat elementi topilmadi
 *       500:
 *         description: Server xatosi
 */
cartItems.delete('/deleteCartItem/:id', cartItemController.deleteCartItem);

module.exports = cartItems;
