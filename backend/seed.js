import bcrypt from "bcrypt";
import User from "./models/User.js";
import connectDB from "./db/connection.js";
import dotenv from "dotenv";

dotenv.config();

const register = async () => {
  try {
    await connectDB();
    const hashedPassword = await bcrypt.hash("admin", 10);
    const newUser = new User({
      name: "Admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
    });
    await newUser.save();
    console.log("Admin user created successfully");
  } catch (error) {
    console.error("Error creating admin user:", error);
  }
};

register();
