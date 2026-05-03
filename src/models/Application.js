import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    seekerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    interviewMessage: { type: String }, // e.g. "Interview on Monday 10 AM at ..."
    cvUrl: { type: String },
    coverLetter: { type: String },
}, { timestamps: true });

if (mongoose.models.Application) {
    delete mongoose.models.Application;
}

export default mongoose.model('Application', applicationSchema);
