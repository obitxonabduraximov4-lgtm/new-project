const { Router } = require('express');
const admins = Router();

const adminController = require('../controller/admin.controller');

/**
 * @swagger
 * tags:
 *   name: Admins
 *   description: Adminlarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /admins/createAdmin:
 *   post:
 *     summary: Yangi admin yaratish
 *     tags: [Admins]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Admin muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
admins.post('/createAdmin', adminController.createAdmin);

/**
 * @swagger
 * /admins/getAdmins:
 *   get:
 *     summary: Barcha adminlarni olish
 *     tags: [Admins]
 *     responses:
 *       200:
 *         description: Adminlar ro'yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Server xatosi
 */
admins.get('/getAdmins', adminController.getAdmins);

/**
 * @swagger
 * /admins/getAdminById/{id}:
 *   get:
 *     summary: Adminni ID bo'yicha olish
 *     tags: [Admins]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admin muvaffaqiyatli qaytarildi
 *       404:
 *         description: Admin topilmadi
 *       500:
 *         description: Server xatosi
 */
admins.get('/getAdminById/:id', adminController.getAdminById);

/**
 * @swagger
 * /admins/searchAdmin:
 *   get:
 *     summary: Adminni qidirish
 *     tags: [Admins]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admin topildi
 *       400:
 *         description: Noto'g'ri so'rov
 *       500:
 *         description: Server xatosi
 */
admins.get('/searchAdmin', adminController.searchAdmins);

/**
 * @swagger
 * /admins/updateAdmin/{id}:
 *   put:
 *     summary: Adminni yangilash
 *     tags: [Admins]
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
 *               login:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Admin muvaffaqiyatli yangilandi
 *       404:
 *         description: Admin topilmadi
 *       500:
 *         description: Server xatosi
 */
admins.put('/updateAdmin/:id', adminController.updateAdmin);

/**
 * @swagger
 * /admins/deleteAdmin/{id}:
 *   delete:
 *     summary: Adminni o'chirish
 *     tags: [Admins]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admin muvaffaqiyatli o'chirildi
 *       404:
 *         description: Admin topilmadi
 *       500:
 *         description: Server xatosi
 */
admins.delete('/deleteAdmin/:id', adminController.deleteAdmin);

module.exports = admins;
