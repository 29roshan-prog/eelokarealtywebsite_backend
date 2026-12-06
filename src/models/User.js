import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    intent: { type: String, default: '' },
    saved: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }],
  },
  { timestamps: true },
);

userSchema.methods.toSafe = function toSafe() {
  return { id: this._id, name: this.name, email: this.email, phone: this.phone, role: this.role, intent: this.intent, saved: this.saved };
};

export default mongoose.model('User', userSchema);
