import mongoose from 'mongoose';

const MoodSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    mood: {
      type: String,
      required: true,
      enum: ['😠', '☁️', '😐', '🙂', '🌟'],
    },
    note: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const Mood = mongoose.models.Mood || mongoose.model('Mood', MoodSchema);

export default Mood;
