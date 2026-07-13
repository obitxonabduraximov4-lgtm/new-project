const { Router } = require('express');
const customerCards = Router();

const customerCardController = require('../controller/customerCard.controller');

/**
 * @swagger
 * tags:
 *   name: CustomerCards
 *   description: Mijoz kartalarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /customerCards/createCustomerCard:
 *   post:
 *     summary: Yangi mijoz kartasi yaratish
 *     tags: [CustomerCards]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               number:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Karta muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
customerCards.post('/createCustomerCard', customerCardController.createCustomerCard);

/**
 * @swagger
 * /customerCards/getCustomerCards:
 *   get:
 *     summary: Barcha mijoz kartalarini olish
 *     tags: [CustomerCards]
 *     responses:
 *       200:
 *         description: Kartalar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
customerCards.get('/getCustomerCards', customerCardController.getCustomerCards);

/**
 * @swagger
 * /customerCards/getCustomerCardById/{id}:
 *   get:
 *     summary: Mijoz kartasini ID bo'yicha olish
 *     tags: [CustomerCards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Karta muvaffaqiyatli qaytarildi
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
customerCards.get('/getCustomerCardById/:id', customerCardController.getCustomerCardById);

/**
 * @swagger
 * /customerCards/updateCustomerCard/{id}:
 *   put:
 *     summary: Mijoz kartasini yangilash
 *     tags: [CustomerCards]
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
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Karta muvaffaqiyatli yangilandi
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
customerCards.put('/updateCustomerCard/:id', customerCardController.updateCustomerCard);

/**
 * @swagger
 * /customerCards/deleteCustomerCard/{id}:
 *   delete:
 *     summary: Mijoz kartasini o'chirish
 *     tags: [CustomerCards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Karta muvaffaqiyatli o'chirildi
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
customerCards.delete('/deleteCustomerCard/:id', customerCardController.deleteCustomerCard);

module.exports = customerCards;
