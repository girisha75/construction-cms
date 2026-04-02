import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  siteName: { type: String, default: 'CMS Owner' },
  logoUrl: { type: String, default: '/logo.png' },
  themeColor: { type: String, default: '#3b82f6' },
  favicon: String,
  seo: {
    title: String,
    description: String,
    keywords: [String],
    social: {
      twitter: String,
      facebook: String
    }
  },
  contact: {
    email: String,
    phone: String,
    address: String
  },
  navigation: [{
    title: String,
    url: String,
    children: [{
      title: String,
      url: String
    }]
  }],
  contentBlocks: [{
    key: String, // 'hero', 'features', 'cta'
    title: String,
    content: mongoose.Schema.Types.Mixed,
    type: { type: String, enum: ['text', 'image', 'video', 'html'] },
    settings: mongoose.Schema.Types.Mixed
  }],
  analytics: {
    googleTag: String,
    enabled: { type: Boolean, default: false }
  },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  updatedAt: { type: Date, default: Date.now }
});

siteSettingsSchema.index({ key: 1 });
export default mongoose.model('SiteSettings', siteSettingsSchema);

