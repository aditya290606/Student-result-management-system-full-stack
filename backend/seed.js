const mongoose = require("mongoose");
const Result = require("./models/Result");

mongoose.connect("mongodb://127.0.0.1:27017/results");

const subjects = ["Maths", "Physics", "Chemistry", "English", "CS"];

function getGrade(marks) {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  return "F";
}

async function seedData() {
  try {
    await Result.deleteMany(); // clear old

    let allData = [];

    for (let i = 0; i < 50; i++) {
      const roll = `SS2411011${String(i + 1).padStart(2, "0")}`;
      const name = `Student ${i + 1}`;

      for (let sem = 1; sem <= 8; sem++) {
        subjects.forEach((sub) => {
          const marks = Math.floor(Math.random() * 41) + 60; // 60–100
          const grade = getGrade(marks);

          allData.push({
            rollNumber: roll,
            name,
            subject: sub,
            marks,
            grade,
            semester: String(sem),
          });
        });
      }
    }

    await Result.insertMany(allData);

    console.log("✅ 50 Students × 8 Sem × 5 Subjects = 2000 Records Inserted");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedData();