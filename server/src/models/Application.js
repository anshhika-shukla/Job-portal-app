const { randomUUID } = require('crypto');

const applications = [];

class Application {
  constructor({ job, candidate, resume, coverLetter }) {
    this._id = randomUUID();
    this.job = job;
    this.candidate = candidate;
    this.resume = resume || '';
    this.coverLetter = coverLetter || '';
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  async save() {
    applications.push(this);
    return this;
  }

  static async find(query = {}) {
    return applications.filter(application => {
      return Object.entries(query).every(([key, value]) => application[key] === value);
    });
  }
}

module.exports = Application;
