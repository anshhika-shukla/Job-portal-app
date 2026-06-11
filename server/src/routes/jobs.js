const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const jobController = require('../controllers/jobController');

router.get('/', jobController.listJobs);
router.post('/', auth, jobController.createJob);
router.get('/:id', jobController.getJob);
router.put('/:id', auth, jobController.updateJob);
router.delete('/:id', auth, jobController.deleteJob);
router.post('/:id/apply', auth, jobController.applyJob);

module.exports = router;
