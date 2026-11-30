const { Router } = require("express");
const Authorization = require("../../common/guard/authorization.guard");
const userController = require("./user.controller");

const router = Router();
router.get("/profile", Authorization, userController.getProfile);

module.exports = {
  UserRouter: router,
};
