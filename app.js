const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const setupSwagger = require('./swagger/swagger');
const { sequelize } = require('./models');

const customerRoutes = require('./routes/customerRoute');
const adminRoutes = require('./routes/adminRoute');
const eventRoutes = require('./routes/eventRoute');
const venueRoutes = require('./routes/venueRoute');
const ticketRoutes = require('./routes/ticketRoute');
const cartRoutes = require('./routes/cartRoute');
const bookingRoutes = require('./routes/bookingRoute');
const langRoutes = require('./routes/langRoute');
const regionRoutes = require('./routes/regionRoute');
const districtRoutes = require('./routes/districtRoute');
const eventTypeRoutes = require('./routes/eventTypeRoute');
const humanCategoryRoutes = require('./routes/humanCategoryRoute');
const ticketStatusRoutes = require('./routes/ticketStatusRoute');
const seatTypeRoutes = require('./routes/seatTypeRoute');
const typesRoutes = require('./routes/typesRoute');
const paymentMethodRoutes = require('./routes/paymentMethodRoute');
const deliveryMethodRoutes = require('./routes/deliveryMethodRoute');
const customerCardRoutes = require('./routes/customerCardRoute');
const customerAddressRoutes = require('./routes/customerAddressRoute');
const seatRoutes = require('./routes/seatRoute');
const cartItemRoutes = require('./routes/cartItemRoute');
const venuePhotoRoutes = require('./routes/venuePhotoRoute');
const venueTypesRoutes = require('./routes/venueTypesRoute');

dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: '*'
  })
);

setupSwagger(app);

app.use('/api/customers', customerRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/venues', venueRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/carts', cartRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/langs', langRoutes);
app.use('/api/regions', regionRoutes);
app.use('/api/districts', districtRoutes);
app.use('/api/eventTypes', eventTypeRoutes);
app.use('/api/humanCategories', humanCategoryRoutes);
app.use('/api/ticketStatuses', ticketStatusRoutes);
app.use('/api/seatTypes', seatTypeRoutes);
app.use('/api/types', typesRoutes);
app.use('/api/paymentMethods', paymentMethodRoutes);
app.use('/api/deliveryMethods', deliveryMethodRoutes);
app.use('/api/customerCards', customerCardRoutes);
app.use('/api/customerAddresses', customerAddressRoutes);
app.use('/api/seats', seatRoutes);
app.use('/api/cartItems', cartItemRoutes);
app.use('/api/venuePhotos', venuePhotoRoutes);
app.use('/api/venueTypes', venueTypesRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
