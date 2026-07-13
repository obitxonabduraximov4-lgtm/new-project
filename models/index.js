const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Lang = require('./lang')(sequelize, Sequelize);
const Region = require('./region')(sequelize, Sequelize);
const District = require('./district')(sequelize, Sequelize);
const PaymentMethod = require('./paymentMethod')(sequelize, Sequelize);
const DeliveryMethod = require('./deliveryMethod')(sequelize, Sequelize);
const TicketStatus = require('./ticketStatus')(sequelize, Sequelize);
const EventType = require('./eventType')(sequelize, Sequelize);
const HumanCategory = require('./humanCategory')(sequelize, Sequelize);
const SeatType = require('./seatType')(sequelize, Sequelize);
const Types = require('./types')(sequelize, Sequelize);

const Customer = require('./customer')(sequelize, Sequelize);
const CustomerCard = require('./customerCard')(sequelize, Sequelize);
const CustomerAddress = require('./customerAddress')(sequelize, Sequelize);
const Admin = require('./admin')(sequelize, Sequelize);
const Venue = require('./venue')(sequelize, Sequelize);
const VenuePhoto = require('./venuePhoto')(sequelize, Sequelize);
const VenueTypes = require('./venueTypes')(sequelize, Sequelize);
const Seat = require('./seat')(sequelize, Sequelize);
const Event = require('./event')(sequelize, Sequelize);
const Ticket = require('./ticket')(sequelize, Sequelize);
const Cart = require('./cart')(sequelize, Sequelize);
const CartItem = require('./cartItem')(sequelize, Sequelize);
const Booking = require('./booking')(sequelize, Sequelize);

Lang.associate(sequelize.models);
Region.associate(sequelize.models);
District.associate(sequelize.models);
PaymentMethod.associate(sequelize.models);
DeliveryMethod.associate(sequelize.models);
TicketStatus.associate(sequelize.models);
EventType.associate(sequelize.models);
HumanCategory.associate(sequelize.models);
SeatType.associate(sequelize.models);
Types.associate(sequelize.models);
Customer.associate(sequelize.models);
CustomerCard.associate(sequelize.models);
CustomerAddress.associate(sequelize.models);
Admin.associate(sequelize.models);
Venue.associate(sequelize.models);
VenuePhoto.associate(sequelize.models);
VenueTypes.associate(sequelize.models);
Seat.associate(sequelize.models);
Event.associate(sequelize.models);
Ticket.associate(sequelize.models);
Cart.associate(sequelize.models);
CartItem.associate(sequelize.models);
Booking.associate(sequelize.models);

module.exports = {
    Customer, CustomerCard, CustomerAddress,
    Admin,
    Venue, VenuePhoto, VenueTypes,
    Seat, SeatType,
    Event, EventType, HumanCategory,
    Ticket, TicketStatus,
    Cart, CartItem,
    Booking, PaymentMethod, DeliveryMethod,
    Lang, Region, District, Types,
    sequelize,
};
