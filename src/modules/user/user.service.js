const autoBind = require("auto-bind");
const UserModel = require("./user.model");

class UserService {
  #model;
  constructor() {
    autoBind(this)
    this.module = UserModel;
  }

}

module.exports = new UserService();
