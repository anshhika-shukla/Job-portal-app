const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');

exports.listJobs = async (req, res) => {
  try {
    const jobs = await Job.find();
    const enriched = await Promise.all(jobs.map(async (job) => {
      const recruiter = await User.findById(job.recruiter);
      return {
        ...job,
        recruiter: recruiter ? { name: recruiter.name, email: recruiter.email } : null,
      };
    }));
    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createJob = async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') return res.status(403).json({ message: 'Only recruiters can create jobs' });
    const job = new Job({ ...req.body, recruiter: req.user.id });
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    const recruiter = await User.findById(job.recruiter);
    res.json({
      ...job,
      recruiter: recruiter ? { name: recruiter.name, email: recruiter.email } : null,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.recruiter.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.recruiter.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });
    await job.remove();
    res.json({ message: 'Job removed' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.applyJob = async (req, res) => {
  try {
    if (req.user.role !== 'candidate') return res.status(403).json({ message: 'Only candidates can apply' });
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    const application = new Application({ job: job._id, candidate: req.user.id, resume: req.body.resume || '', coverLetter: req.body.coverLetter || '' });
    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
