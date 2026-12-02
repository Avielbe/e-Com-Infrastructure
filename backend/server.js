require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');



const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error('MONGODB_URI is not set');
  process.exit(1);
}

mongoose.connect(mongoUri)
  .then(() => console.log('Successfully connected to mongodb'))
  .catch((err) => {
    const name = err && err.name ? err.name : 'Error';
    console.error(`Failed to connect to mongodb (${name})`);
  });

  ///
//   const express = require('express');
// const router = express.Router();
// const Product = require('./models/Product'); // Assuming you have a Product model

// router.get('/products', async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;
