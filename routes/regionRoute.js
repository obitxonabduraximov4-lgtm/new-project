const { Router } = require('express');
const regions = Router();

const regionController = require('../controller/region.controller');

/**
 * @swagger
 * tags:
 *   name: Regions
 *   description: Viloyatlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /regions/createRegion:
 *   post:
 *     summary: Yangi viloyat yaratish
 *     tags: [Regions]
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
 *         description: Viloyat muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
regions.post('/createRegion', regionController.createRegion);

/**
 * @swagger
 * /regions/getRegions:
 *   get:
 *     summary: Barcha viloyatlarni olish
 *     tags: [Regions]
 *     responses:
 *       200:
 *         description: Viloyatlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
regions.get('/getRegions', regionController.getRegions);

/**
 * @swagger
 * /regions/getRegionById/{id}:
 *   get:
 *     summary: Viloyatni ID bo'yicha olish
 *     tags: [Regions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Viloyat muvaffaqiyatli qaytarildi
 *       404:
 *         description: Viloyat topilmadi
 *       500:
 *         description: Server xatosi
 */
regions.get('/getRegionById/:id', regionController.getRegionById);

/**
 * @swagger
 * /regions/updateRegion/{id}:
 *   put:
 *     summary: Viloyatni yangilash
 *     tags: [Regions]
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
 *         description: Viloyat muvaffaqiyatli yangilandi
 *       404:
 *         description: Viloyat topilmadi
 *       500:
 *         description: Server xatosi
 */
regions.put('/updateRegion/:id', regionController.updateRegion);

/**
 * @swagger
 * /regions/deleteRegion/{id}:
 *   delete:
 *     summary: Viloyatni o'chirish
 *     tags: [Regions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Viloyat muvaffaqiyatli o'chirildi
 *       404:
 *         description: Viloyat topilmadi
 *       500:
 *         description: Server xatosi
 */
regions.delete('/deleteRegion/:id', regionController.deleteRegion);

module.exports = regions; 
















