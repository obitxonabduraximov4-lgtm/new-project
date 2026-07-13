const { Router } = require('express');
const langs = Router();

const langController = require('../controller/lang.controller');

/**
 * @swagger
 * tags:
 *   name: Langs
 *   description: Tillarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /langs/createLang:
 *   post:
 *     summary: Yangi til yaratish
 *     tags: [Langs]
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
 *         description: Til muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
langs.post('/createLang', langController.createLang);

/**
 * @swagger
 * /langs/getLangs:
 *   get:
 *     summary: Barcha tillarni olish
 *     tags: [Langs]
 *     responses:
 *       200:
 *         description: Tillar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
langs.get('/getLangs', langController.getLangs);

/**
 * @swagger
 * /langs/getLangById/{id}:
 *   get:
 *     summary: Tilni ID bo'yicha olish
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Til muvaffaqiyatli qaytarildi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
langs.get('/getLangById/:id', langController.getLangById);

/**
 * @swagger
 * /langs/updateLang/{id}:
 *   put:
 *     summary: Tilni yangilash
 *     tags: [Langs]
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
 *         description: Til muvaffaqiyatli yangilandi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
langs.put('/updateLang/:id', langController.updateLang);

/**
 * @swagger
 * /langs/deleteLang/{id}:
 *   delete:
 *     summary: Tilni o'chirish
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Til muvaffaqiyatli o'chirildi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
langs.delete('/deleteLang/:id', langController.deleteLang);

module.exports = langs;





