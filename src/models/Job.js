import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    location: { type: String, required: true },
    salary: { type: String },
    jobType: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship'], required: true },
    qualification: { type: String },
    requiredSkills: [{ type: String }],
    deadline: { type: Date },
}, { timestamps: true });
if (mongoose.models.Job) {
    delete mongoose.models.Job;
}

export default mongoose.model('Job', jobSchema);
