const students = [
    { name: "Aarav", marks: 78 },
    { name: "Neha", marks: 85 },
    { name: "Rohan", marks: 92 },
    { name: "Ishita", marks: 67 },
    { name: "Kabir", marks: 88 },
    { name: "Meera", marks: 95 },
    { name: "Arjun", marks: 73 }
];

function findHighestMark(list) {
    console.log("========== Students Marks ==========");
    console.table(list);
    
    let topper = list.reduce((prev, curr) => prev.marks > curr.marks ? prev : curr);
    
    console.log("************** Summary **************");
    console.log("Highest Mark:", topper.marks);
    console.log("Topper Student:", topper.name);
    console.log("*************************************");
}

findHighestMark(students);