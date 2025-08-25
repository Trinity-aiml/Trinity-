const students = [
    {
        name: "Aarav Sharma",
        age: 20,
        course: "B.Tech Computer Science",
        college: "Tech Valley Institute",
        rollNo: "CS2025A01",
        marks: {
            Maths: 88,
            Physics: 76,
            Programming: 94
        }
    },
    {
        name: "Neha Verma",
        age: 19,
        course: "B.Sc Information Technology",
        college: "Global Tech University",
        rollNo: "IT2025B07",
        marks: {
            Maths: 79,
            Physics: 82,
            Programming: 89
        }
    },
    {
        name: "Rohan Mehta",
        age: 21,
        course: "B.Tech Artificial Intelligence",
        college: "NextGen Engineering College",
        rollNo: "AI2025C12",
        marks: {
            Maths: 91,
            Physics: 85,
            Programming: 96
        }
    }
];

function calculateTotal(marks) {
    return Object.values(marks).reduce((a, b) => a + b, 0);
}

function printStudentDetails(list) {
    let topper = null;

    list.forEach((s, index) => {
        const total = calculateTotal(s.marks);
        const avg = (total / Object.keys(s.marks).length).toFixed(2);

        console.log("============== Student", index + 1, "==============");
        console.log("Name:", s.name);
        console.log("Age:", s.age);
        console.log("Course:", s.course);
        console.log("College:", s.college);
        console.log("Roll No:", s.rollNo);
        console.log("Marks:");
        console.table(s.marks);
        console.log("Total Marks:", total);
        console.log("Average Marks:", avg);
        console.log("====================================\n");

        if (!topper || total > topper.total) {
            topper = { name: s.name, total };
        }
    });

    console.log("************** Summary **************");
    console.log("Topper:", topper.name, "with", topper.total, "marks");
    console.log("*************************************");
}

printStudentDetails(students);