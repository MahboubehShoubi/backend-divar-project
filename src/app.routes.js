const { Router } = require("express");
const { AuthRoutes } = require("./modules/auth/auth.routes");
const { UserRouter } = require("./modules/user/user.routes");

const mainRouter = Router();
mainRouter.use("/auth", AuthRoutes);
mainRouter.use("/user" , UserRouter);

module.exports = mainRouter;
