const pool = require('../config/db');

const getMeetings = async (req, res) => {
  try {
    let query, params;

    if (req.user.role === 'student') {
      query = `
        SELECT m.*, c.name AS company_name
        FROM meetings m
        JOIN companies c ON m.company_id = c.id
        WHERE m.user_id = $1
        ORDER BY m.date ASC
      `;
      params = [req.user.userId];
    } else if (req.user.role === 'company') {
      query = `
        SELECT m.*, u.name AS student_name, u.email AS student_email
        FROM meetings m
        JOIN users u ON m.user_id = u.id
        WHERE m.company_id = $1
        ORDER BY m.date ASC
      `;
      params = [req.query.companyId];
    } else {
      query = `
        SELECT m.*, u.name AS student_name, c.name AS company_name
        FROM meetings m
        JOIN users u ON m.user_id = u.id
        JOIN companies c ON m.company_id = c.id
        ORDER BY m.date ASC
      `;
      params = [];
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const createMeeting = async (req, res) => {
  const { companyId, date, slotId } = req.body;
  const userId = req.user.userId;

  if (!companyId || !date) {
    return res.status(400).json({ error: 'companyId and date are required' });
  }

  try {
    const companyCheck = await pool.query('SELECT id FROM companies WHERE id = $1', [companyId]);
    if (companyCheck.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid companyId' });
    }

    if (slotId) {
      const slotCheck = await pool.query(
        'SELECT id, is_booked FROM meeting_slots WHERE id = $1', [slotId]
      );
      if (slotCheck.rows.length === 0) return res.status(404).json({ error: 'Slot not found' });
      if (slotCheck.rows[0].is_booked) return res.status(409).json({ error: 'Slot already booked' });
      await pool.query('UPDATE meeting_slots SET is_booked = TRUE WHERE id = $1', [slotId]);
    }

    const result = await pool.query(
      'INSERT INTO meetings (user_id, company_id, date, slot_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, companyId, date, slotId || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

const updateMeetingStatus = async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Status must be pending, confirmed, or cancelled' });
  }

  try {
    const result = await pool.query(
      'UPDATE meetings SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { getMeetings, createMeeting, updateMeetingStatus };
