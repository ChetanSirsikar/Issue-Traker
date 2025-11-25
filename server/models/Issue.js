import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  title: { type: String, required: true },
  owner: { type: String },
  status: { 
    type: String, 
    enum: ['New', 'Assigned', 'Fixed', 'Closed'],
    default: 'New'
  },
  created: { type: Date, default: Date.now },
  effort: { type: Number },
  due: { type: Date },
});

const Issue = mongoose.model('Issue', issueSchema);

export default Issue;
