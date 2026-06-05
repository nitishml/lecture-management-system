require("dotenv").config();
const bcrypt = require("bcryptjs");
const { initDb } = require("../src/config/database");
const { createUser, ROLES } = require("../src/models/user.model");

const SEED_USERS = [
    { name: "Admin Demo", mobile: "0000000000", password: "Admin@123", role: ROLES.STAFF },
    { name: "Teacher A1", mobile: "9999999991", password: "Teacher@123", role: ROLES.TEACHER },
];

async function seed() {
    const db = initDb();

    for (const user of SEED_USERS) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        try {
            const id = createUser(db, { ...user, hashedPassword });
            console.log(`Created user: ${user.name} (id=${id}, role=${user.role})`);
        } catch (err) {
            if (err.message.includes("UNIQUE constraint failed")) {
                console.log(`Skipped (already exists): ${user.mobile}`);
            } else {
                throw err;
            }
        }
    }
}

seed().catch(console.error);