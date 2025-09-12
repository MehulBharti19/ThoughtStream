<<<<<<< HEAD
// //here we do the mongoDB connection
// const mongoose = require('mongoose');

// const connectDB = async () => {

//     try {
//  mongoose.set('strictQuery',false);
//  const conn = await mongoose.connect(process.env.MONGODB_URI);
//  console.log('Database Connected: '+conn.connection.host);
//     } catch (error) {
//      console.log(error);
//     }
// }

// //we need to export connectDB func other we wont be able to use it
// module.exports = connectDB;

// server/config/db.js
// PostgreSQL (Neon) via Prisma — replaces the old Mongoose connection.

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function connectDB() {
  try {
    // Simple ping
    await prisma.$queryRaw`SELECT 1`;
    console.log('Database Connected: PostgreSQL (Neon)');
  } catch (err) {
    console.error('DB connection error:', err);
    process.exit(1);
  }
}

module.exports = { prisma, connectDB };
=======
//here we do the mongoDB connection
const mongoose = require('mongoose');

const connectDB = async () => {

    try {
 mongoose.set('strictQuery',false);
 const conn = await mongoose.connect(process.env.MONGODB_URI);
 console.log('Database Connected: '+conn.connection.host);
    } catch (error) {
     console.log(error);
    }
}

//we need to export connectDB func other we wont be able to use it
module.exports = connectDB;
>>>>>>> 4c9ca690261c84249f826614f580b6b7ca13ee77
