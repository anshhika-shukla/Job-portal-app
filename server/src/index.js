const dns = require('dns')
dns.setDefaultResultOrder('ipv4first')
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const bcrypt = require('bcryptjs')
const User = require('./models/User')
const Job = require('./models/Job')
const connectDB = require('./config/db')

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

const seedData = async () => {
  const recruiterEmail = 'recruiter@company.com'
  const candidateEmail = 'candidate@jobseeker.com'
  let recruiter = await User.findOne({ email: recruiterEmail })
  let candidate = await User.findOne({ email: candidateEmail })

  if (!recruiter) {
    const hash = await bcrypt.hash('recruiter123', 10)
    recruiter = new User({ name: 'Recruiter Pro', email: recruiterEmail, password: hash, role: 'recruiter' })
    await recruiter.save()
  }

  if (!candidate) {
    const hash = await bcrypt.hash('candidate123', 10)
    candidate = new User({ name: 'Candidate Star', email: candidateEmail, password: hash, role: 'candidate' })
    await candidate.save()
  }

  const existingJobs = await Job.find()
  if (!existingJobs.length) {
    const sampleJobs = [
      { title: 'Product Designer', company: 'Atlas Careers', location: 'Remote', description: 'Design modern SaaS experiences and collaborate with product teams to launch elegant interfaces for enterprise customers.', salary: '$95k - $115k', type: 'Full-time' },
      { title: 'Frontend Engineer', company: 'SmartStream Labs', location: 'New York, NY', description: 'Build high-performance React products with clean, reusable components and ship delightful user experiences.', salary: '$110k - $130k', type: 'Full-time' },
      { title: 'Full Stack Developer', company: 'Bridge Interactive', location: 'Austin, TX', description: 'Work across the stack building APIs, dashboards, and recruitment tools for a fast-moving hiring platform.', salary: '$105k - $125k', type: 'Hybrid' },
      { title: 'Recruitment Operations Lead', company: 'WorkWise', location: 'San Francisco, CA', description: 'Lead recruiting operations for technical hiring teams, optimize workflows, and improve candidate experience.', salary: '$90k - $110k', type: 'Full-time' },
      { title: 'Data Engineer', company: 'Pulse AI', location: 'Remote', description: 'Build data pipelines, integrate hiring metrics, and power analytics dashboards for recruitment intelligence.', salary: '$120k - $140k', type: 'Remote' },
      { title: 'Talent Acquisition Specialist', company: 'Nova Talent', location: 'Seattle, WA', description: 'Own outreach and candidate engagement for technology roles at scale while representing employer brands with energy.', salary: '$75k - $90k', type: 'Full-time' },
      { title: 'Backend API Engineer', company: 'LaunchPad', location: 'Boston, MA', description: 'Design secure, scalable APIs and improve application performance for a modern job marketplace.', salary: '$115k - $135k', type: 'Full-time' },
      { title: 'Growth Marketing Manager', company: 'HireFlow', location: 'Chicago, IL', description: 'Run growth campaigns, optimize acquisition funnels, and help reach thousands of new employers and candidates.', salary: '$85k - $100k', type: 'Full-time' },
      { title: 'Customer Success Lead', company: 'Talent Grid', location: 'Los Angeles, CA', description: 'Partner with customers to drive adoption, launch greenfield programs, and deliver exceptional recruitment outcomes.', salary: '$95k - $115k', type: 'Hybrid' },
      { title: 'Software Engineering Intern', company: 'Nova Talent', location: 'Remote', description: 'Join a product team working on hiring tools and build production-ready features with mentorship from senior engineers.', salary: '$25/hr', type: 'Internship' }
    ]

    for (const jobData of sampleJobs) {
      const job = new Job({ ...jobData, recruiter: recruiter._id })
      await job.save()
    }
  }
}

connectDB().then(async () => {
  await seedData()

  app.use('/api/auth', require('./routes/auth'))
  app.use('/api/jobs', require('./routes/jobs'))

  const PORT = parseInt(process.env.PORT, 10) || 5000
  const startServer = (port) => {
    const server = app.listen(port, () => console.log(`Server running on port ${port}`))
    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`Port ${port} in use, trying ${port + 1}`)
        startServer(port + 1)
      } else {
        console.error('Server failed to start:', err)
        process.exit(1)
      }
    })
  }

  startServer(PORT)
}).catch(err => {
  console.error('Failed to initialize server:', err)
  process.exit(1)
})
