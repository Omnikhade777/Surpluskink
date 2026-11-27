import prisma  from "./db.js";
async function startServer() {
  try {
    await prisma.$connect();

    console.log("Database connected successfully!");

  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
}

startServer();
