const express = require('express')
const { addWishlistController, getWishlistController, deleteWishlistController } = require('../Controllers/wishlistController')
const { addToCartController, getCartController, deleteCartController, cartClearController } = require('../Controllers/cartController')

const router = new express.Router()
router.post('/add-wishlist',addWishlistController)
router.get('/get-wishlist',getWishlistController)
router.delete('/delete-wishlist/:id',deleteWishlistController)
router.post('/add-cart',addToCartController)
router.get('/get-cart',getCartController)
router.delete('/delete-cart/:id',deleteCartController)
router.delete('/empty-cart',cartClearController)


module.exports = router