const pool = require('../config/db');

const applyForJob = async (req, res) => {
  const { jobId, coverLetter } = req.body;
  const userId = req.user.userId;

  if (!jobId) return res.status(400).json({ error: 'jobId is required' });

  try {
    const jobCheck = await pool.query('SELECT id FROM jobs WHERE id = $1', [jobId]);
    if (jobCheck.rows.length === 0) return res.status(404).json({ error: 'Job not found' });

    const result = await pool.query(
      `INSERT INTO applications (user_id, job_id, cover_letter)
       VALUES ($1, $2, $3) RETURNING *`,
      [userId, jobId, coverLetter]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'You have already applied for this job' });
    res.status(500).json({ error: 'Server error' });
  }
};

const getMyApplications = async (req, res) => {
  const userId = req.user.userId;
  try {
    const result = await pool.query(
      `SELECT a.*, j.title AS job_title, j.location, j.salary, j.employment_type,
              c.name AS company_name, c.logo_url
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN companies c ON j.company_id = c.id
       WHERE a.user_id = $1
       ORDER BY a.created_at DESC`,
      [userId]
    );
    res.json(result.rows);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};

const getMyAppliedJobIds = async (req, res) => {
  const userId = req.user.userId;
  try {
    const result = await pool.query(
      'SELECT job_id FROM applications WHERE user_id = $1',
      [userId]
    );
    res.json(result.rows.map((r) => r.job_id));
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};

const updateApplicationStatus = async (req, res) => {
  const { status } = req.body;
  const valid = ['pending', 'reviewed', 'accepted', 'rejected'];
  if (!valid.includes(status)) return res.status(400).json({ error: 'Invalid status' });

  try {
    const result = await pool.query(
      'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Application not found' });
    res.json(result.rows[0]);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { applyForJob, getMyApplications, getMyAppliedJobIds, updateApplicationStatus };
