const pool = require('../config/db');

const getSlots = async (req, res) => {
  const { companyId } = req.query;
  if (!companyId) return res.status(400).json({ error: 'companyId is required' });

  try {
    const result = await pool.query(
      `SELECT * FROM meeting_slots
       WHERE company_id = $1 AND is_booked = FALSE AND start_time > NOW()
       ORDER BY start_time ASC`,
      [companyId]
    );
    res.json(result.rows);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getSlots };
