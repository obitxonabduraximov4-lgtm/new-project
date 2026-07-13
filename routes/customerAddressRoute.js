const { Router } = require('express');
const customerAddresses = Router();

const customerAddressController = require('../controller/customerAddress.controller');

/**
 * @swagger
 * tags:
 *   name: CustomerAddresses
 *   description: Mijoz manzillarini boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /customerAddresses/createCustomerAddress:
 *   post:
 *     summary: Yangi mijoz manzili yaratish
 *     tags: [CustomerAddresses]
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
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: integer
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       201:
 *         description: Manzil muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
customerAddresses.post('/createCustomerAddress', customerAddressController.createCustomerAddress);

/**
 * @swagger
 * /customerAddresses/getCustomerAddresses:
 *   get:
 *     summary: Barcha mijoz manzillarini olish
 *     tags: [CustomerAddresses]
 *     responses:
 *       200:
 *         description: Manzillar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
customerAddresses.get('/getCustomerAddresses', customerAddressController.getCustomerAddresses);

/**
 * @swagger
 * /customerAddresses/getCustomerAddressById/{id}:
 *   get:
 *     summary: Mijoz manzilini ID bo'yicha olish
 *     tags: [CustomerAddresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Manzil muvaffaqiyatli qaytarildi
 *       404:
 *         description: Manzil topilmadi
 *       500:
 *         description: Server xatosi
 */
customerAddresses.get('/getCustomerAddressById/:id', customerAddressController.getCustomerAddressById);

/**
 * @swagger
 * /customerAddresses/updateCustomerAddress/{id}:
 *   put:
 *     summary: Mijoz manzilini yangilash
 *     tags: [CustomerAddresses]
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
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Manzil muvaffaqiyatli yangilandi
 *       404:
 *         description: Manzil topilmadi
 *       500:
 *         description: Server xatosi
 */
customerAddresses.put('/updateCustomerAddress/:id', customerAddressController.updateCustomerAddress);

/**
 * @swagger
 * /customerAddresses/deleteCustomerAddress/{id}:
 *   delete:
 *     summary: Mijoz manzilini o'chirish
 *     tags: [CustomerAddresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Manzil muvaffaqiyatli o'chirildi
 *       404:
 *         description: Manzil topilmadi
 *       500:
 *         description: Server xatosi
 */
customerAddresses.delete('/deleteCustomerAddress/:id', customerAddressController.deleteCustomerAddress);

module.exports = customerAddresses;
