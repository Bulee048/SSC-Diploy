import dotenv from "dotenv";
dotenv.config({ path: "backend/.env" });
import dns from "dns";

// Fix DNS SRV lookup issues on Windows Node.js
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGO_URI = process.env.MONGO_URI;

async function createAdmin() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    const db = mongoose.connection.db;
    const usersCollection = db.collection("users");

    const email = "admin@scc.edu";
    const passwordRaw = "Admin123!";

    const existingUser = await usersCollection.findOne({ email });

    if (existingUser) {
      console.log(`User ${email} already exists. Updating role to 'admin'...`);
      await usersCollection.updateOne({ email }, { $set: { role: "admin" } });
      console.log("Role updated to 'admin'.");
    } else {
      console.log(`Creating new admin account (${email})...`);
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(passwordRaw, salt);

      await usersCollection.insertOne({
        name: "System Administrator",
        email: email,
        password: hashedPassword,
        role: "admin",
        authProvider: "local",
        isVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log("Admin account created successfully!");
    }

    console.log("\n==================================");
    console.log("🔑 Admin Login Credentials:");
    console.log(`📧 Email    : ${email}`);
    console.log(`🔑 Password : ${passwordRaw}`);
    console.log("==================================\n");

  } catch (err) {
    console.error("Error creating admin account:", err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

createAdmin();
