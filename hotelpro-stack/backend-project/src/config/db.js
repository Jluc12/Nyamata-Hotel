import mongoose from "mongoose";

export async function connectDB(uri) {
  mongoose.set("strictQuery", true);
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log("✅ MongoDB connected:", mongoose.connection.name);
  } catch (err) {
    console.error("\n❌ Could not connect to MongoDB at:", uri);
    console.error("   Reason:", err.message);
    console.error("\nFix it:");
    console.error("  1. Install MongoDB Community Server: https://www.mongodb.com/try/download/community");
    console.error("  2. Make sure the 'MongoDB' Windows service is running (services.msc → MongoDB → Start)");
    console.error("  3. OR use MongoDB Atlas and set MONGODB_URI in backend-project/.env to your Atlas SRV string");
    console.error("  4. Then run: npm run dev\n");
    process.exit(1);
  }
}
