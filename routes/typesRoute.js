const { Router } = require('express');
const types = Router();

const typesController = require('../controller/types.controller');

/**
 * @swagger
 * tags:
 *   name: Types
 *   description: Turlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /types/createType:
 *   post:
 *     summary: Yangi tur yaratish
 *     tags: [Types]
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
 *         description: Tur muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
types.post('/createType', typesController.createType);

/**
 * @swagger
 * /types/getTypes:
 *   get:
 *     summary: Barcha turlarni olish
 *     tags: [Types]
 *     responses:
 *       200:
 *         description: Turlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
types.get('/getTypes', typesController.getTypes);

/**
 * @swagger
 * /types/getTypeById/{id}:
 *   get:
 *     summary: Turni ID bo'yicha olish
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tur muvaffaqiyatli qaytarildi
 *       404:
 *         description: Tur topilmadi
 *       500:
 *         description: Server xatosi
 */
types.get('/getTypeById/:id', typesController.getTypeById);

/**
 * @swagger
 * /types/updateType/{id}:
 *   put:
 *     summary: Turni yangilash
 *     tags: [Types]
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
 *         description: Tur muvaffaqiyatli yangilandi
 *       404:
 *         description: Tur topilmadi
 *       500:
 *         description: Server xatosi
 */
types.put('/updateType/:id', typesController.updateType);

/**
 * @swagger
 * /types/deleteType/{id}:
 *   delete:
 *     summary: Turni o'chirish
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tur muvaffaqiyatli o'chirildi
 *       404:
 *         description: Tur topilmadi
 *       500:
 *         description: Server xatosi
 */
types.delete('/deleteType/:id', typesController.deleteType);

module.exports = types;
