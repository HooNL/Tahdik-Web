// @description   Get all menu items
// @route         GET /api/data/menus
// @access       Public
exports.getAllMenus = (req, res, next) => {
  res.json({
    status: "success",
    data: [
      { id: 1, name: "Pizza", price: 9.99 },
      { id: 2, name: "Burger", price: 5.99 },
      { id: 3, name: "Pasta", price: 7.99 },
    ],
  })
}

// @description   Get single menu item by ID
// @route         GET /api/data/menus/:id
// @access       Public
exports.getMenuById = (req, res, next) => {
  const { id } = req.params
  const menuItem = {
    id,
    name: "Pizza",
    price: 9.99,
  }
  res.json({
    status: "success",
    data: menuItem,
  })
}

// @description   Create a new menu item
// @route         POST /api/data/menus
// @access       Private
exports.createMenu = (req, res, next) => {
  const newMenuItem = req.body
  res.status(201).json({
    status: "success",
    data: newMenuItem,
    message: "Menu item created successfully",
  })
}

// @description   Update an existing menu item
// @route         PUT /api/data/menus/:id
// @access       Private
exports.updateMenu = (req, res, next) => {
  const { id } = req.params
  const updatedData = req.body
  res.json({
    status: "success",
    data: { id, ...updatedData },
    message: "Menu item updated successfully",
  })
}

// @description   Delete an existing menu item
// @route         DELETE /api/data/menus/:id
// @access       Private
exports.deleteMenu = (req, res, next) => {
  const { id } = req.params
  res.json({
    status: "success",
    data: { id },
    message: "Menu item deleted successfully",
  })
}
