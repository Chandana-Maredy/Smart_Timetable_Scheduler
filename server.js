const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const { loadSubjects, saveSubjects } = require("./storage");
const { generateTimetable } = require("./scheduler");

const app = express();

app.use(express.static("public"));
app.use(bodyParser.json());

/* =========================
   SUBJECT ROUTES
========================= */

// GET SUBJECTS
app.get("/subjects", (req, res) => {
    try {
        const subjects = loadSubjects();
        res.json(subjects);
    } catch (err) {
        console.error("Error loading subjects:", err);
        res.json([]);
    }
});

// ADD / UPDATE SUBJECTS
app.post("/add-subject", (req, res) => {
    try {
        let subjects = [];

        if (Array.isArray(req.body)) {
            subjects = req.body;
        } else {
            subjects = loadSubjects();
            subjects.push(req.body);
        }

        // ✅ CLEAN + VALIDATE DATA
        subjects = subjects.filter(s =>
            s &&
            typeof s.name === "string" &&
            typeof s.teacher === "string" &&
            s.name.trim() !== "" &&
            s.teacher.trim() !== "" &&
            Number(s.credits) > 0
        );

        saveSubjects(subjects);

        res.json({ success: true });

    } catch (err) {
        console.error("Error saving subjects:", err);
        res.status(500).json({ success: false });
    }
});

/* =========================
   TIMETABLE STORAGE
========================= */

function loadTimetables() {
    try {
        if (!fs.existsSync("timetables.json")) return {};

        const data = fs.readFileSync("timetables.json", "utf-8");

        if (!data) return {};

        return JSON.parse(data);

    } catch (err) {
        console.error("Error loading timetables:", err);
        return {};
    }
}

function saveTimetables(data) {
    try {
        fs.writeFileSync("timetables.json", JSON.stringify(data, null, 2));
    } catch (err) {
        console.error("Error saving timetables:", err);
    }
}

/* =========================
   GENERATE TIMETABLE
========================= */

app.get("/generate", (req, res) => {
    try {
        const subjects = loadSubjects();

        console.log("Subjects:", subjects); // 🔥 DEBUG

        if (!subjects || subjects.length === 0) {
            return res.json([]);
        }

        const timetable = generateTimetable(subjects);

        console.log("Generated timetable:", timetable); // 🔥 DEBUG

        res.json(timetable);

    } catch (err) {
        console.error("Error generating timetable:", err);
        res.json([]);
    }
});

/* =========================
   SAVE TIMETABLE (PER SECTION)
========================= */

app.post("/add-subject", (req, res) => {

    let subjects = loadSubjects();

    subjects.push(req.body);

    saveSubjects(subjects);

    res.json({ success: true });
});

/* =========================
   LOAD TIMETABLE
========================= */

app.get("/timetable/:section", (req, res) => {
    try {
        let all = loadTimetables();
        res.json(all[req.params.section] || []);
    } catch (err) {
        console.error("Error loading timetable:", err);
        res.json([]);
    }
});

/* =========================
   ROOT
========================= */

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

/* =========================
   SERVER START
========================= */

app.listen(3000, () => {
    console.log("✅ Server running on http://localhost:3000");
});