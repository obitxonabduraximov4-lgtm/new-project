const { Router } = require('express');
const humanCategories = Router();

const humanCategoryController = require('../controller/humanCategory.controller');

/**
 * @swagger
 * tags:
 *   name: HumanCategories
 *   description: Inson toifalarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /humanCategories/createHumanCategory:
 *   post:
 *     summary: Yangi inson toifasini yaratish
 *     tags: [HumanCategories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *     responses:
 *       201:
 *         description: Toifa muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
humanCategories.post('/createHumanCategory', humanCategoryController.createHumanCategory);

/**
 * @swagger
 * /humanCategories/getHumanCategories:
 *   get:
 *     summary: Barcha inson toifalarini olish
 *     tags: [HumanCategories]
 *     responses:
 *       200:
 *         description: Toifalar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
humanCategories.get('/getHumanCategories', humanCategoryController.getHumanCategories);

/**
 * @swagger
 * /humanCategories/getHumanCategoryById/{id}:
 *   get:
 *     summary: Inson toifasini ID bo'yicha olish
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Toifa muvaffaqiyatli qaytarildi
 *       404:
 *         description: Toifa topilmadi
 *       500:
 *         description: Server xatosi
 */
humanCategories.get('/getHumanCategoryById/:id', humanCategoryController.getHumanCategoryById);

/**
 * @swagger
 * /humanCategories/updateHumanCategory/{id}:
 *   put:
 *     summary: Inson toifasini yangilash
 *     tags: [HumanCategories]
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
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Toifa muvaffaqiyatli yangilandi
 *       404:
 *         description: Toifa topilmadi
 *       500:
 *         description: Server xatosi
 */
humanCategories.put('/updateHumanCategory/:id', humanCategoryController.updateHumanCategory);

/**
 * @swagger
 * /humanCategories/deleteHumanCategory/{id}:
 *   delete:
 *     summary: Inson toifasini o'chirish
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Toifa muvaffaqiyatli o'chirildi
 *       404:
 *         description: Toifa topilmadi
 *       500:
 *         description: Server xatosi
 */
humanCategories.delete('/deleteHumanCategory/:id', humanCategoryController.deleteHumanCategory);

module.exports = humanCategories;
