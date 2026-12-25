const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

async function initDB() {
    const username = process.argv[2];
    if (!username) throw new Error("Usage: node init/index.js <your-username>");
    if (!process.env.ATLASDB_URL) throw new Error("ATLASDB_URL is missing in .env");

    await mongoose.connect(process.env.ATLASDB_URL);

    const user = await User.findOne({ username });
    if (!user) throw new Error(`No user "${username}". Sign up in the app first.`);

    // add only listings that aren't there yet; nothing is deleted
    const existing = new Set(await Listing.distinct("title"));
    const fresh = initData.data
        .filter((item) => !existing.has(item.title))
        .map((item) => ({ ...item, owner: user._id }));

    await Listing.insertMany(fresh);
    console.log(`Added ${fresh.length} listings, skipped ${initData.data.length - fresh.length}.`);
}

initDB()
    .catch((err) => {
        console.log(err.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());