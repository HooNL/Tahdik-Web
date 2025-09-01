const express = require("express")
const router = express.Router()

const {
  getAllMenus,
  getMenuById,
  createMenu,
  updateMenu,
  deleteMenu,
} = require("../controllers/menus")

router
  .route("/")
  .get(getAllMenus)
  .post(createMenu)

router
  .route("/:id")
  .get(getMenuById)
  .put(updateMenu)
  .delete(deleteMenu)

module.exports = router
