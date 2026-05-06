import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";

// WARNING: This is a utility route for development/debugging only.
// In a production app, you should protect this with Admin-only middleware.

export async function GET() {
    try {
        await connectDB();
        const users = await User.find({}).lean();

        const filteredUsers = users.map(user => {
            const data = { ...user, _id: user._id.toString() };
            if (data.role === 'company' || data.role === 'employee') {
                const seekerFields = ['skills', 'education', 'gender', 'dateOfBirth', 'sectors', 'designation', 'aboutMe', 'cvUrl', 'projects', 'experience', 'achievements', 'training', 'languages', 'savedJobs', 'searchHistory'];
                seekerFields.forEach(field => delete data[field]);
            } else if (data.role === 'seeker') {
                const companyFields = ['companyName', 'description', 'location', 'employeeOf', 'employeeRole', 'companyEmail', 'companyPhone', 'website'];
                companyFields.forEach(field => delete data[field]);
            }
            return data;
        });

        return NextResponse.json(filteredUsers);
    } catch (e) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
