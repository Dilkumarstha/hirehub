import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Simple plain password for demo or hashed
    role: { type: String, enum: ['seeker', 'company', 'employee'], required: true },
    // Employee Specific (links an employee account to their company)
    employeeOf: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    employeeRole: { type: String, default: '' }, // e.g. "HR Manager", "Recruiter"
    // Seeker Specific details
    skills: [{ type: String }],
    education: { type: String },
    gender: { type: String },
    dateOfBirth: { type: Date },
    sectors: [{ type: String }],
    designation: { type: String },
    aboutMe: { type: String },
    profilePic: { type: String },
    cvUrl: { type: String },
    projects: [{ title: String, description: String, link: String }],
    experience: [{ company: String, role: String, duration: String, description: String }],
    achievements: [{ type: String }],
    training: [{ title: String, institution: String, year: String }],
    languages: [{ type: String }],
    phone: { type: String },
    savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }],
    searchHistory: [{
        term: String,
        location: String,
        jobType: String,
        timestamp: { type: Date, default: Date.now }
    }],
    // Company Specific details
    companyName: { type: String },
    companyEmail: { type: String },
    companyPhone: { type: String },
    website: { type: String },
    description: { type: String },
    location: { type: String },
}, { timestamps: true });

if (mongoose.models.User) {
    delete mongoose.models.User;
}

export default mongoose.model('User', userSchema);
