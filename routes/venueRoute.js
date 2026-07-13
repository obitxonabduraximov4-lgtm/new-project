const { Router } = require('express');
const venues = Router();

const venueController = require('../controller/venue.controller');

/**
 * @swagger
 * tags:
 *   name: Venues
 *   description: Maydonlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /venues/createVenue:
 *   post:
 *     summary: Yangi maydon yaratish
 *     tags: [Venues]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Maydon muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
venues.post('/createVenue', venueController.createVenue);

/**
 * @swagger
 * /venues/getVenues:
 *   get:
 *     summary: Barcha maydonlarni olish
 *     tags: [Venues]
 *     responses:
 *       200:
 *         description: Maydonlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
venues.get('/getVenues', venueController.getVenues);

/**
 * @swagger
 * /venues/getVenueById/{id}:
 *   get:
 *     summary: Maydonni ID bo'yicha olish
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maydon muvaffaqiyatli qaytarildi
 *       404:
 *         description: Maydon topilmadi
 *       500:
 *         description: Server xatosi
 */
venues.get('/getVenueById/:id', venueController.getVenueById);

/**
 * @swagger
 * /venues/searchVenue:
 *   get:
 *     summary: Maydonni qidirish
 *     tags: [Venues]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maydon topildi
 *       400:
 *         description: Noto'g'ri so'rov
 *       500:
 *         description: Server xatosi
 */
venues.get('/searchVenue', venueController.searchVenues);

/**
 * @swagger
 * /venues/updateVenue/{id}:
 *   put:
 *     summary: Maydonni yangilash
 *     tags: [Venues]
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
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       200:
 *         description: Maydon muvaffaqiyatli yangilandi
 *       404:
 *         description: Maydon topilmadi
 *       500:
 *         description: Server xatosi
 */
venues.put('/updateVenue/:id', venueController.updateVenue);

/**
 * @swagger
 * /venues/deleteVenue/{id}:
 *   delete:
 *     summary: Maydonni o'chirish
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Maydon muvaffaqiyatli o'chirildi
 *       404:
 *         description: Maydon topilmadi
 *       500:
 *         description: Server xatosi
 */
venues.delete('/deleteVenue/:id', venueController.deleteVenue);

module.exports = venues;
