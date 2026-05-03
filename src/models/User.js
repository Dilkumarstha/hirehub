import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Simple plain password for demo or hashed
    role: { type: String, enum: ['seeker', 'company'], required: true },
    // Seeker Specific details
    skills: [{ type: String }],
    education: { type: String },
    gender: { type: String },
    dateOfBirth: { type: Date },
    sectors: [{ type: String }],
    designation: { type: String },
    aboutMe: { type: String },
    cvUrl: { type: String },
    savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }],
    // Company Specific details
    companyName: { type: String },
    description: { type: String },
    location: { type: String },
}, { timestamps: true });

if (mongoose.models.User) {
    delete mongoose.models.User;
}

export default mongoose.model('User', userSchema);
