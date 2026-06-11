const { randomUUID } = require('crypto');

const jobs = [];

class Job {
  constructor({ title, company, location, description, salary, recruiter }) {
    this._id = randomUUID();
    this.title = title;
    this.company = company || '';
    this.location = location || '';
    this.description = description || '';
    this.salary = salary || '';
    this.recruiter = recruiter || null;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  async save() {
    const index = jobs.findIndex(job => job._id === this._id);
    this.updatedAt = new Date();
    if (index >= 0) {
      jobs[index] = this;
    } else {
      jobs.push(this);
    }
    return this;
  }

  async remove() {
    const index = jobs.findIndex(job => job._id === this._id);
    if (index >= 0) jobs.splice(index, 1);
  }

  static async find() {
    return jobs;
  }

  static async findById(id) {
    return jobs.find(job => job._id === id);
  }
}

module.exports = Job;
