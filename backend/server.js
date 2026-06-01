const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const companyRoutes = require('./routes/companies');
const jobFairRoutes = require('./routes/jobFairs');
const jobRoutes = require('./routes/jobs');
const meetingRoutes = require('./routes/meetings');
const applicationRoutes = require('./routes/applications');
const meetingSlotRoutes = require('./routes/meetingSlots');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/companies', companyRoutes);
app.use('/api/v1/jobfairs', jobFairRoutes);
app.use('/api/v1/jobs', jobRoutes);
app.use('/api/v1/meetings', meetingRoutes);
app.use('/api/v1/applications', applicationRoutes);
app.use('/api/v1/meeting-slots', meetingSlotRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Job Fair Platform API' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
