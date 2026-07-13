const { Router } = require('express');
const venueTypes = Router();

const venueTypesController = require('../controller/venueTypes.controller');

/**
 * @swagger
 * tags:
 *   name: VenueTypes
 *   description: Maydon turlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /venueTypes/createVenueType:
 *   post:
 *     summary: Yangi maydon turi yaratish
 *     tags: [VenueTypes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: integer
 *               type_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Maydon turi muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
venueTypes.post('/createVenueType', venueTypesController.createVenueType);

/**
 * @swagger
 * /venueTypes/getVenueTypes:
 *   get:
 *     summary: Barcha maydon turlarini olish
 *     tags: [VenueTypes]
 *     responses:
 *       200:
 *         description: Maydon turlari ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
venueTypes.get('/getVenueTypes', venueTypesController.getVenueTypes);

/**
 * @swagger
 * /venueTypes/getVenueTypeById/{id}:
 *   get:
 *     summary: Maydon turini ID bo'yicha olish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maydon turi muvaffaqiyatli qaytarildi
 *       404:
 *         description: Maydon turi topilmadi
 *       500:
 *         description: Server xatosi
 */
venueTypes.get('/getVenueTypeById/:id', venueTypesController.getVenueTypeById);

/**
 * @swagger
 * /venueTypes/updateVenueType/{id}:
 *   put:
 *     summary: Maydon turini yangilash
 *     tags: [VenueTypes]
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
 *               venue_id:
 *                 type: integer
 *               type_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Maydon turi muvaffaqiyatli yangilandi
 *       404:
 *         description: Maydon turi topilmadi
 *       500:
 *         description: Server xatosi
 */
venueTypes.put('/updateVenueType/:id', venueTypesController.updateVenueType);

/**
 * @swagger
 * /venueTypes/deleteVenueType/{id}:
 *   delete:
 *     summary: Maydon turini o'chirish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maydon turi muvaffaqiyatli o'chirildi
 *       404:
 *         description: Maydon turi topilmadi
 *       500:
 *         description: Server xatosi
 */
venueTypes.delete('/deleteVenueType/:id', venueTypesController.deleteVenueType);

module.exports = venueTypes;
