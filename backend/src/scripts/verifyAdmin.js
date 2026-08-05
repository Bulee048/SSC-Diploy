import dotenv from "dotenv";
dotenv.config({ path: "backend/.env" });
import dns from "dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import connectDB from "../config/db.js";
import User from "../models/User.js";
import mongoose from "mongoose";

async function setAdminPassword() {
  try {
    await connectDB();
    console.log("Connected to DB.");

    let admin = await User.findOne({ email: "admin@scc.edu" });

    if (!admin) {
      admin = await User.create({
        name: "System Administrator",
        email: "admin@scc.edu",
        password: "admin123",
        role: "admin",
        isVerified: true
      });
      console.log("Created admin account with password admin123");
    } else {
      admin.password = "admin123";
      admin.role = "admin";
      admin.isVerified = true;
      await admin.save();
      console.log("Updated admin@scc.edu password to admin123");
    }

    const verifyUser = await User.findOne({ email: "admin@scc.edu" }).select("+password");
    const isMatch = await verifyUser.comparePassword("admin123");
    console.log("Password verification for admin123:", isMatch);

  } catch (e) {
    console.error("Error:", e);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

setAdminPassword();
