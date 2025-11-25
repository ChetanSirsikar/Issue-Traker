import express from 'express';
import Issue from '../models/Issue.js';

const router = express.Router();

// GET /api/issues - List all issues with optional filtering
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    // Add more filters as needed

    const issues = await Issue.find(filter);
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/issues - Create a new issue
router.post('/', async (req, res) => {
  const issue = new Issue(req.body);
  try {
    const newIssue = await issue.save();
    res.status(201).json(newIssue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/issues/:id - Get a single issue
router.get('/:id', async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/issues/:id - Update an issue (partial update)
router.patch('/:id', async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/issues/:id - Delete an issue
router.delete('/:id', async (req, res) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json({ message: 'Issue deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
