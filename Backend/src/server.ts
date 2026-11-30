import app from "./app.js";
import prisma  from "./db.js";
 
async function isDbConnected():Promise<boolean>{
  try {

        console.log("Checking database connection...");

        await prisma.$queryRaw`SELECT 1`;

        console.log("Database connected successfully!");

    return true;

  } catch (error) {
    console.error("Database connection failed:", error);
    
    return false;
  }
}



async function ServerConnected(){

  const isconnected=await isDbConnected();

  if(isconnected){

    app.listen(3000,()=>{
      console.log("your app is running on port 3000");

    });

  }else{

    console.log("Server cannot start because database is disconnected");
    process.exit(1);

  }
}

ServerConnected();