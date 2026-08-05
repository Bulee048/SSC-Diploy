import mongoose from "mongoose";
import dns from "node:dns";
import User from "./src/models/User.js";
import Group from "./src/models/Group.js";
import Meeting from "./src/models/Meeting.js";

dns.setServers(['8.8.8.8', '1.1.1.1']);

const uri = "mongodb+srv://dulmin_db_user:root123@cluster0.1ijgakn.mongodb.net/?appName=Cluster0";

const checkDb = async () => {
  try {
    await mongoose.connect(uri);
    const userCount = await User.countDocuments();
    const groupCount = await Group.countDocuments();
    const meetingCount = await Meeting.countDocuments();
    
    console.log(`✅ Database is populated!`);
    console.log(`Users: ${userCount}`);
    console.log(`Groups: ${groupCount}`);
    console.log(`Meetups: ${meetingCount}`);
    
    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
};

checkDb();
