const { Router } = require('express');
const customers = Router();

const customerController = require('../controller/customer.controller');

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Mijozlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /customers/createCustomer:
 *   post:
 *     summary: Yangi mijoz yaratish
 *     tags: [Customers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *               gender:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Mijoz muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
customers.post('/createCustomer', customerController.createCustomer);

/**
 * @swagger
 * /customers/getCustomers:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [Customers]
 *     responses:
 *       200:
 *         description: Mijozlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
customers.get('/getCustomers', customerController.getCustomers);

/**
 * @swagger
 * /customers/getCustomerById/{id}:
 *   get:
 *     summary: Mijozni ID bo'yicha olish
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mijoz muvaffaqiyatli qaytarildi
 *       404:
 *         description: Mijoz topilmadi
 *       500:
 *         description: Server xatosi
 */
customers.get('/getCustomerById/:id', customerController.getCustomerById);

/**
 * @swagger
 * /customers/searchCustomer:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [Customers]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mijoz topildi
 *       400:
 *         description: Noto'g'ri so'rov
 *       500:
 *         description: Server xatosi
 */
customers.get('/searchCustomer', customerController.searchCustomers);

/**
 * @swagger
 * /customers/updateCustomer/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [Customers]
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
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Mijoz muvaffaqiyatli yangilandi
 *       404:
 *         description: Mijoz topilmadi
 *       500:
 *         description: Server xatosi
 */
customers.put('/updateCustomer/:id', customerController.updateCustomer);

/**
 * @swagger
 * /customers/deleteCustomer/{id}:
 *   delete:
 *     summary: Mijozni o'chirish
 *     tags: [Customers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Mijoz muvaffaqiyatli o'chirildi
 *       404:
 *         description: Mijoz topilmadi
 *       500:
 *         description: Server xatosi
 */
customers.delete('/deleteCustomer/:id', customerController.deleteCustomer);

module.exports = customers;
