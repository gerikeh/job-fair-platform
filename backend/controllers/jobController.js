const pool = require('../config/db');

const getAllJobs = async (req, res) => {
  try {
    const { companyId, jobFairId } = req.query;
    let query = `
      SELECT j.*, c.name AS company_name, c.industry
      FROM jobs j
      JOIN companies c ON j.company_id = c.id
    `;
    const params = [];
    if (jobFairId) {
      query += ` JOIN company_job_fairs cjf ON j.company_id = cjf.company_id WHERE cjf.job_fair_id = $1`;
      params.push(jobFairId);
    } else if (companyId) {
      params.push(companyId);
      query += ` WHERE j.company_id = $${params.length}`;
    }
    query += ' ORDER BY j.created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const getJobById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT j.*, c.name AS company_name, c.industry
       FROM jobs j JOIN companies c ON j.company_id = c.id
       WHERE j.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const createJob = async (req, res) => {
  const { title, description, salary, location, companyId } = req.body;
  if (!title || !companyId) {
    return res.status(400).json({ error: 'Title and companyId are required' });
  }
  try {
    const companyCheck = await pool.query('SELECT id FROM companies WHERE id = $1', [companyId]);
    if (companyCheck.rows.length === 0) {
      return res.status(400).json({ error: 'Company does not exist' });
    }

    const result = await pool.query(
      'INSERT INTO jobs (title, description, salary, location, company_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, salary, location, companyId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const deleteJob = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAllJobs, getJobById, createJob, deleteJob };
