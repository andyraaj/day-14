const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dns.setDefaultResultOrder("ipv4first");
const mongoose = require('mongoose')

 
async function connectToDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to MongoDB")
    } catch (error) {
        console.error("Database connection error:", error.message)
        process.exit(1)
    }
}


module.exports = connectToDatabase;