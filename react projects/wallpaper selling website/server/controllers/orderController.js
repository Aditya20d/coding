const Order = require('../models/Order');
const Wallpaper = require('../models/Wallpaper');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_fallback');

// @desc    Create new order & Stripe Session
// @route   POST /api/orders/checkout
// @access  Private
const createCheckoutSession = async (req, res) => {
  const { wallpaperId } = req.body;

  try {
    const wallpaper = await Wallpaper.findById(wallpaperId);
    
    if (!wallpaper) {
      return res.status(404).json({ message: 'Wallpaper not found' });
    }

    // Create an order in our database
    const order = await Order.create({
      user: req.user._id, // Assumes authMiddleware attaches user to req
      orderItems: [
        {
          wallpaper: wallpaper._id,
          price: wallpaper.price,
          title: wallpaper.title
        }
      ],
      totalPrice: wallpaper.price,
    });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: wallpaper.title,
              images: [wallpaper.thumbnailUrl],
            },
            unit_amount: Math.round(wallpaper.price * 100), // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `http://localhost:5173/success?order=${order._id}`,
      cancel_url: `http://localhost:5173/wallpaper/${wallpaper._id}`,
      client_reference_id: order._id.toString(),
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating checkout session' });
  }
};

module.exports = { createCheckoutSession };
