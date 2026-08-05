import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";

import User from "../models/User.js";
import Module from "../models/Module.js";
import Assignment from "../models/Assignment.js";
import KuppiPost from "../models/KuppiPost.js";
import Exam from "../models/Exam.js";

const seedDatabase = async () => {
    try {
        await connectDB();
        
        console.log("Clearing old full seed data (Modules, Assignments, KuppiPosts, Exams)...");
        await Module.deleteMany({});
        await Assignment.deleteMany({});
        await KuppiPost.deleteMany({});
        await Exam.deleteMany({});
        
        console.log("Fetching users...");
        let user = await User.findOne({ email: "leader@scc.edu" });
        if (!user) {
            console.log("No user found. Run 'npm run seed:groups' first.");
            process.exit(1);
        }

        console.log("Seeding Modules...");
        const modules = await Module.insertMany([
            {
                user: user._id,
                name: "Software Engineering",
                code: "SE201",
                sessionType: "LECTURE",
                durationMinutes: 120,
                requiredRoomType: "LECTURE_HALL",
                year: 2,
                semester: 1,
                batchType: "WEEKDAY"
            },
            {
                user: user._id,
                name: "Data Structures",
                code: "CS202",
                sessionType: "LAB",
                durationMinutes: 180,
                requiredRoomType: "LAB",
                year: 2,
                semester: 1,
                batchType: "WEEKDAY"
            }
        ]);

        console.log("Seeding Assignments...");
        await Assignment.insertMany([
            {
                userId: user._id,
                title: "Build REST API",
                description: "Create a REST API for the SCC project",
                subject: "Software Engineering",
                dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
                priority: "high",
                status: "pending"
            },
            {
                userId: user._id,
                title: "Binary Tree Implementation",
                description: "Implement a Binary Search Tree in C++",
                subject: "Data Structures",
                dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                priority: "medium",
                status: "in_progress"
            }
        ]);

        console.log("Seeding Kuppi Posts...");
        await KuppiPost.insertMany([
            {
                ownerId: user._id,
                title: "React Basics Kuppi",
                description: "Let's learn React hooks and components together.",
                subject: "Web Development",
                eventDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                meetingLink: "https://meet.google.com/abc-defg-hij",
                status: "scheduled"
            },
            {
                ownerId: user._id,
                title: "Data Structures Mid-term Revision",
                description: "Solving past papers for CS202.",
                subject: "Data Structures",
                eventDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
                meetingLink: "https://meet.google.com/xyz-uvwx-qwe",
                status: "scheduled"
            }
        ]);

        console.log("Seeding Exams...");
        await Exam.insertMany([
            {
                student_id: user._id.toString(),
                module_Id: "SE201",
                module_name: "Software Engineering",
                examDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
                exam_Type: "midterm",
                coverage_Topics: ["Agile", "Scrum", "UML"],
                difficulty: 3
            },
            {
                student_id: user._id.toString(),
                module_Id: "CS202",
                module_name: "Data Structures",
                examDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
                exam_Type: "final",
                coverage_Topics: ["Trees", "Graphs", "Sorting"],
                difficulty: 4
            }
        ]);

        console.log("Full Database Seed Complete!");
        process.exit(0);
    } catch (err) {
        console.error("Error seeding full database:", err);
        process.exit(1);
    }
};

seedDatabase();
