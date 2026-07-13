const { Router } = require('express');
const districts = Router();

const districtController = require('../controller/district.controller');

/**
 * @swagger
 * tags:
 *   name: Districts
 *   description: Tumanlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /districts/createDistrict:
 *   post:
 *     summary: Yangi tuman yaratish
 *     tags: [Districts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Tuman muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
districts.post('/createDistrict', districtController.createDistrict);

/**
 * @swagger
 * /districts/getDistricts:
 *   get:
 *     summary: Barcha tumanlarni olish
 *     tags: [Districts]
 *     responses:
 *       200:
 *         description: Tumanlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
districts.get('/getDistricts', districtController.getDistricts);

/**
 * @swagger
 * /districts/getDistrictById/{id}:
 *   get:
 *     summary: Tumanni ID bo'yicha olish
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tuman muvaffaqiyatli qaytarildi
 *       404:
 *         description: Tuman topilmadi
 *       500:
 *         description: Server xatosi
 */
districts.get('/getDistrictById/:id', districtController.getDistrictById);

/**
 * @swagger
 * /districts/updateDistrict/{id}:
 *   put:
 *     summary: Tumanni yangilash
 *     tags: [Districts]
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
 *               region_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Tuman muvaffaqiyatli yangilandi
 *       404:
 *         description: Tuman topilmadi
 *       500:
 *         description: Server xatosi
 */
districts.put('/updateDistrict/:id', districtController.updateDistrict);

/**
 * @swagger
 * /districts/deleteDistrict/{id}:
 *   delete:
 *     summary: Tumanni o'chirish
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Tuman muvaffaqiyatli o'chirildi
 *       404:
 *         description: Tuman topilmadi
 *       500:
 *         description: Server xatosi
 */
districts.delete('/deleteDistrict/:id', districtController.deleteDistrict);

module.exports = districts;
