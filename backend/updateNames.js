const mongoose = require("mongoose");
const Result = require("./models/Result");

mongoose.connect("mongodb://127.0.0.1:27017/results");

const firstNames = [
  "Aarav", "Vivaan", "Aditya", "Vihaan", "Arjun", "Sai", "Ayaan", "Krishna", "Ishaan", "Shaurya",
  "Ananya", "Aadhya", "Diya", "Saanvi", "Pari", "Isha", "Riya", "Aarohi", "Anika", "Navya",
  "Raj", "Amit", "Rahul", "Vikram", "Suresh", "Karthik", "Siddharth", "Manish", "Gaurav", "Rohit",
  "Priya", "Sneha", "Kiran", "Neha", "Pooja", "Anjali", "Swati", "Shruti", "Megha", "Kavya"
];

const lastNames = [
  "Sharma", "Patel", "Singh", "Kumar", "Gupta", "Das", "Shah", "Reddy", "Verma", "Rao",
  "Naik", "Khan", "Choudhury", "Bose", "Nair", "Iyer", "Jain", "Agarwal", "Bansal", "Yadav",
  "Desai", "Joshi", "Chauhan", "Menon", "Kaur", "Mishra", "Pandey", "Chatterjee", "Bhatt", "Garg"
];

function getRandomName() {
  const f = firstNames[Math.floor(Math.random() * firstNames.length)];
  const l = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${f} ${l}`;
}

async function updateNames() {
  try {
    // Get all distinct roll numbers
    const distinctRolls = await Result.distinct("rollNumber");
    console.log(`Found ${distinctRolls.length} unique roll numbers.`);

    for (const roll of distinctRolls) {
      const randomName = getRandomName();
      await Result.updateMany({ rollNumber: roll }, { $set: { name: randomName } });
      console.log(`Updated roll ${roll} to name: ${randomName}`);
    }

    console.log("All names updated successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error updating names:", error);
    process.exit(1);
  }
}

updateNames();
