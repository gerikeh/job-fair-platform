const pool = require('../config/db');

const getAllCompanies = async (req, res) => {
  try {
    const { industry, search } = req.query;
    let query = 'SELECT * FROM companies';
    const params = [];
    const conditions = [];

    if (industry) {
      params.push(industry);
      conditions.push(`industry ILIKE $${params.length}`);
    }
    if (search) {
      params.push(`%${search}%`);
      conditions.push(`name ILIKE $${params.length}`);
    }
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const getCompanyById = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM companies WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const createCompany = async (req, res) => {
  const { name, industry, description } = req.body;
  if (!name || !industry) {
    return res.status(400).json({ error: 'Name and industry are required' });
  }
  try {
    const result = await pool.query(
      'INSERT INTO companies (name, industry, description) VALUES ($1, $2, $3) RETURNING *',
      [name, industry, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const updateCompany = async (req, res) => {
  const { name, industry, description } = req.body;
  try {
    const result = await pool.query(
      'UPDATE companies SET name = $1, industry = $2, description = $3 WHERE id = $4 RETURNING *',
      [name, industry, description, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const deleteCompany = async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM companies WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Company not found' });
    }
    res.json({ message: 'Company deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getAllCompanies, getCompanyById, createCompany, updateCompany, deleteCompany };
