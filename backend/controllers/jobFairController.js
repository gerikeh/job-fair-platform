const pool = require('../config/db');

const getAllJobFairs = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM job_fairs ORDER BY date ASC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const getJobFairById = async (req, res) => {
  try {
    const fairResult = await pool.query('SELECT * FROM job_fairs WHERE id = $1', [req.params.id]);
    if (fairResult.rows.length === 0) {
      return res.status(404).json({ error: 'Job fair not found' });
    }

    const companiesResult = await pool.query(
      `SELECT c.* FROM companies c
       JOIN company_job_fairs cjf ON c.id = cjf.company_id
       WHERE cjf.job_fair_id = $1`,
      [req.params.id]
    );

    res.json({ ...fairResult.rows[0], companies: companiesResult.rows });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const createJobFair = async (req, res) => {
  const { title, description, date, location } = req.body;
  if (!title || !date || !location) {
    return res.status(400).json({ error: 'Title, date, and location are required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO job_fairs (title, description, date, location) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, description, date, location]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const deleteJobFair = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM job_fairs WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Job fair not found' });
    }
    res.json({ message: 'Job fair deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAllJobFairs, getJobFairById, createJobFair, deleteJobFair };
