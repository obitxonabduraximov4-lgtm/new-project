const { Router } = require('express');
const venuePhotos = Router();

const venuePhotoController = require('../controller/venuePhoto.controller');

/**
 * @swagger
 * tags:
 *   name: VenuePhotos
 *   description: Maydon rasmlarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /venuePhotos/createVenuePhoto:
 *   post:
 *     summary: Yangi maydon rasmi yaratish
 *     tags: [VenuePhotos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               venue_id:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Rasm muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
venuePhotos.post('/createVenuePhoto', venuePhotoController.createVenuePhoto);

/**
 * @swagger
 * /venuePhotos/getVenuePhotos:
 *   get:
 *     summary: Barcha maydon rasmlarini olish
 *     tags: [VenuePhotos]
 *     responses:
 *       200:
 *         description: Rasmlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
venuePhotos.get('/getVenuePhotos', venuePhotoController.getVenuePhotos);

/**
 * @swagger
 * /venuePhotos/getVenuePhotoById/{id}:
 *   get:
 *     summary: Maydon rasmini ID bo'yicha olish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Rasm muvaffaqiyatli qaytarildi
 *       404:
 *         description: Rasm topilmadi
 *       500:
 *         description: Server xatosi
 */
venuePhotos.get('/getVenuePhotoById/:id', venuePhotoController.getVenuePhotoById);

/**
 * @swagger
 * /venuePhotos/updateVenuePhoto/{id}:
 *   put:
 *     summary: Maydon rasmini yangilash
 *     tags: [VenuePhotos]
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
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Rasm muvaffaqiyatli yangilandi
 *       404:
 *         description: Rasm topilmadi
 *       500:
 *         description: Server xatosi
 */
venuePhotos.put('/updateVenuePhoto/:id', venuePhotoController.updateVenuePhoto);

/**
 * @swagger
 * /venuePhotos/deleteVenuePhoto/{id}:
 *   delete:
 *     summary: Maydon rasmini o'chirish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Rasm muvaffaqiyatli o'chirildi
 *       404:
 *         description: Rasm topilmadi
 *       500:
 *         description: Server xatosi
 */
venuePhotos.delete('/deleteVenuePhoto/:id', venuePhotoController.deleteVenuePhoto);

module.exports = venuePhotos;
