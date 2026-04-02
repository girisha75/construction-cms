import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  permissions: [{
    module: String,
    actions: [String] // e.g., ['create', 'read', 'update', 'delete']
  }],
  isSystem: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Role', roleSchema);
