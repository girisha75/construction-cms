import mongoose from 'mongoose';

const companySchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: String,
  domain: { type: String, unique: true },
  settings: mongoose.Schema.Types.Mixed,
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  createdAt: { type: Date, default: Date.now },
  subscription: {
    plan: String,
    status: { type: String, enum: ['active', 'trial', 'canceled'], default: 'trial' },
    stripeId: String
  }
});

export default mongoose.model('Company', companySchema);

