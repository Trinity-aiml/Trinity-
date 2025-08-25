const students = [
    {
        name: "Aarav Sharma",
        marks: { Maths: 85, Physics: 78, Chemistry: 92, English: 74, Computer: 89 }
    },
    {
        name: "Neha Verma",
        marks: { Maths: 72, Physics: 81, Chemistry: 69, English: 88, Computer: 90 }
    },
    {
        name: "Rohan Mehta",
        marks: { Maths: 95, Physics: 89, Chemistry: 94, English: 91, Computer: 97 }
    }
];

function calculateMarks(list) {
    let topper = null;

    list.forEach((s, index) => {
        const total = Object.values(s.marks).reduce((a, b) => a + b, 0);
        const avg = (total / Object.keys(s.marks).length).toFixed(2);
        const percentage = ((total / (Object.keys(s.marks).length * 100)) * 100).toFixed(2);

        console.log("============== Student", index + 1, "==============");
        console.log("Name:", s.name);
        console.table(s.marks);
        console.log("Total Marks:", total);
        console.log("Average Marks:", avg);
        console.log("Percentage:", percentage + "%");
        console.log("====================================\n");

        if (!topper || total > topper.total) {
            topper = { name: s.name, total, percentage };
        }
    });

    console.log("************** Summary **************");
    console.log("Topper:", topper.name);
    console.log("Total Marks:", topper.total);
    console.log("Percentage:", topper.percentage + "%");
    console.log("*************************************");
}

calculateMarks(students);