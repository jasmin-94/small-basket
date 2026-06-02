const express = require("express")

const cartController = require("../controllers/cartController")
const middle = require("../middlewares/emailMiddleware")

const router = express.Router()

router.get("/details",middle.emailMiddleware, cartController.getCart)
router.post("/add-to-cart",middle.emailMiddleware, cartController.addToCart)
router.put("/update",middle.emailMiddleware, cartController.updateQuantity)
router.delete("/delete/:productId",middle.emailMiddleware, cartController.removeFromCart)

module.exports = router