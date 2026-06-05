require("dotenv").config();
const bcrypt = require("bcryptjs");
const { initDb } = require("../src/config/database");
const { createUser, ROLES } = require("../src/models/user.model");
const { createCourse, DOMAIN } = require("../src/models/course.model");
const { createUnit } = require("../src/models/unit.model");
const { createChapter } = require("../src/models/chapter.model");
const { createStudent } = require("../src/models/student.model");

// ─── Seed Data ────────────────────────────────────────────────────────────────

const SEED_USERS = [
    { name: "Admin Demo", mobile: "0000000000", password: "Admin@123", role: ROLES.STAFF },
    { name: "Teacher A1", mobile: "9999999991", password: "Teacher@123", role: ROLES.TEACHER },
    { name: "Teacher B2", mobile: "9999999992", password: "Teacher@123", role: ROLES.TEACHER },
];

const SEED_STUDENTS = [
    { name: "Nikita Goyal", usn: "GSIT260001" },
    { name: "Meera Shere", usn: "GSIT260002" },
    { name: "Veer Dhar", usn: "GSIT260003" },
    { name: "Nirja Dyal", usn: "GSIT260004" },
    { name: "Harrison Sastry", usn: "GSIT260005" },
    { name: "Nirja Bail", usn: "GSIT260006" },
    { name: "Janya Roy", usn: "GSIT260007" },
    { name: "Chandran Sampath", usn: "GSIT260008" },
    { name: "Baljiwan Mander", usn: "GSIT260009" },
    { name: "Faras Hayre", usn: "GSIT260010" },
];

// course → units → chapters
const SEED_COURSES = [
    {
        title: "Data Structures & Algorithms",
        domain: DOMAIN.CS,
        units: [
            {
                title: "Linear Data Structures",
                displayOrder: 1,
                chapters: [
                    {
                        title: "Arrays & Strings",
                        displayOrder: 1,
                    },
                    {
                        "title": "Linked Lists",
                        displayOrder: 2,
                    },
                    {
                        "title": "Stacks & Queues",
                        displayOrder: 3,
                    }
                ]
            },
            {
                title: "Non-Linear Data Structures",
                displayOrder: 2,
                chapters: [
                    {
                        title: "Trees",
                        displayOrder: 1,
                    },
                    {
                        title: "Graphs",
                        displayOrder: 2,
                    },
                    {
                        title: "Heaps",
                        displayOrder: 3,
                    }
                ]
            },
        ],
    },
    {
        title: "Operating Systems",
        domain: DOMAIN.CS,
        units: [
            {
                title: "Process Management",
                displayOrder: 1,
                chapters: [
                    {
                        title: "Processes & Threads",
                        displayOrder: 1,
                    },
                    {
                        title: "CPU Scheduling",
                        displayOrder: 2,
                    },
                    {
                        title: "Deadlock",
                        displayOrder: 3,
                    }
                ],
            },
            {
                title: "Memory Management",
                displayOrder: 2,
                chapters: [
                    {
                        title: "Paging",
                        displayOrder: 1,
                    },
                    {
                        title: "Segmentation",
                        displayOrder: 2,
                    },
                    {
                        title: "Virtual Memory",
                        displayOrder: 3,
                    }
                ],
            },
        ],
    },
    {
        title: "Thermodynamics",
        domain: DOMAIN.MECH,
        units: [
            {
                title: "Laws of Thermodynamics",
                displayOrder: 1,
                chapters: [
                    {
                        title: "Zeroth & First Law",
                        displayOrder: 1,
                    },
                    {
                        title: "Second Law",
                        displayOrder: 2,
                    },
                    {
                        title: "Third Law",
                        displayOrder: 3,
                    }
                ],
            },
            {
                title: "Heat Transfer",
                displayOrder: 2,
                chapters: [
                    {
                        title: "Conduction",
                        displayOrder: 1,
                    },
                    {
                        title: "Convection",
                        displayOrder: 2,
                    },
                    {
                        title: "Radiation",
                        displayOrder: 3,
                    }
                ],
            },
        ],
    },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function tryInsert(label, fn) {
    try {
        const id = fn();
        console.log(`  ✓ Created ${label} (id=${id})`);
        return id;
    } catch (err) {
        if (err.message.includes("UNIQUE constraint failed")) {
            console.log(`  - Skipped ${label} (already exists)`);
            return null;
        }
        throw err;
    }
}

// ─── Seed Functions ───────────────────────────────────────────────────────────

async function seedUsers(db) {
    console.log("\n── Users ──");
    for (const user of SEED_USERS) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        tryInsert(`user "${user.name}"`, () =>
            createUser(db, { ...user, hashedPassword })
        );
    }
}

function seedStudents(db) {
    console.log("\n── Students ──");
    for (const student of SEED_STUDENTS) {
        tryInsert(`student "${student.name}"`, () => createStudent(db, student));
    }
}

function seedCourses(db) {
    console.log("\n── Courses → Units → Chapters ──");
    for (const course of SEED_COURSES) {
        const courseId = tryInsert(`course "${course.title}"`, () =>
            createCourse(db, { title: course.title, domain: course.domain })
        );
        if (!courseId) continue; // was skipped (already exists)

        for (const unit of course.units) {
            const unitId = tryInsert(`  unit "${unit.title}"`, () =>
                createUnit(db, { title: unit.title, courseId, displayOrder: unit.displayOrder })
            );
            if (!unitId) continue;

            for (const chapter of unit.chapters) {
                tryInsert(`    chapter "${chapter}"`, () =>
                    createChapter(db, { title: chapter.title, unitId, displayOrder: chapter.displayOrder })
                );
            }
        }
    }
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function seed() {
    const db = initDb();
    console.log("Seeding database...");

    await seedUsers(db);
    seedStudents(db);
    seedCourses(db);

    console.log("\nDone.");
}

seed().catch(console.error);
