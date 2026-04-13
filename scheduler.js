function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function generateTimetable(subjects, days = 5, slots = 6) {

    let timetable = Array.from({ length: days }, () =>
        Array(slots).fill(null)
    );

    // 🔥 shuffle subjects → different order each time
    subjects = shuffle([...subjects]);

    let theorySubs = subjects.filter(s => s.type === "THEORY");
    let labSubs = subjects.filter(s => s.type === "LAB");

    // LAB placement
    labSubs.forEach(sub => {

        let d = Math.floor(Math.random() * days);

        for (let s = 0; s < slots - 1; s++) {
            if (!timetable[d][s] && !timetable[d][s+1]) {
                timetable[d][s] = sub;
                timetable[d][s+1] = sub;
                return;
            }
        }
    });

    // THEORY placement (spread)
    theorySubs.forEach(sub => {

        let usedDays = shuffle([...Array(days).keys()]);

        let count = 0;

        for (let d of usedDays) {

            if (count >= sub.credits) break;

            for (let s = 0; s < slots; s++) {

                if (!timetable[d][s]) {
                    timetable[d][s] = sub;
                    count++;
                    break;
                }
            }
        }
    });

    return timetable;
}

module.exports = { generateTimetable };