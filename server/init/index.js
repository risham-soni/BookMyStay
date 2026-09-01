const path = require('path');
if (process.env.NODE_ENV !== "production") {
    require('dotenv').config({ path: path.join(__dirname, '../.env') });
}

const mongoose = require("mongoose");
const dns = require("dns");

try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
    // Ignore
}
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(dbUrl);
    console.log("Connected to DB");
}

const initDB = async () => {
    try {
        await main();
        await Listing.deleteMany({});

        // Find or create a demo user
        let demoUser = await User.findOne({ username: "demo_host" });
        if (!demoUser) {
            demoUser = new User({ email: "host@bookmystay.com", username: "demo_host" });
            demoUser = await User.register(demoUser, "password123");
            console.log("Created demo host user:", demoUser.username);
        }

        const listingsWithOwner = initData.data.map((obj) => ({
            ...obj,
            owner: demoUser._id,
        }));

        await Listing.insertMany(listingsWithOwner);
        console.log(`Initialized database with ${listingsWithOwner.length} listings!`);
        process.exit(0);
    } catch (err) {
        console.error("Error initializing DB:", err);
        process.exit(1);
    }
};

initDB();
