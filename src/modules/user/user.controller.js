const autoBind = require("auto-bind");
const userService = require("./user.service");

class UserController {
  #service;
  constructor() {
    autoBind(this);
    this.#service = userService;
  }

  async getProfile(req, res, next) {
    try {
      const user = req.user;
      return res.json({
         user,
         message:"get user information successfuly"
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new UserController();
