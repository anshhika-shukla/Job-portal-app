const { randomUUID } = require('crypto');

const users = [];

class User {
  constructor({ name, email, password, role }) {
    this._id = randomUUID();
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role || 'candidate';
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  async save() {
    users.push(this);
    return this;
  }

  static async findOne(query) {
    return users.find(user => user.email === query.email);
  }

  static async findById(id) {
    return users.find(user => user._id === id);
  }
}

module.exports = User;
