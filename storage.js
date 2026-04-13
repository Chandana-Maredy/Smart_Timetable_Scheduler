const fs = require("fs");

const FILE = "subjects.json";

function loadSubjects() {
    try {
        if (!fs.existsSync(FILE)) return [];
        const data = fs.readFileSync(FILE, "utf-8");
        if (!data) return [];
        return JSON.parse(data);
    } catch {
        return [];
    }
}

function saveSubjects(subjects) {
    fs.writeFileSync(FILE, JSON.stringify(subjects, null, 2));
}

module.exports = { loadSubjects, saveSubjects };