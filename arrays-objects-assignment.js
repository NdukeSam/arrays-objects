// Question 1: Create an array of student objects
const students = [ 
    {id: 1, name: "Agnes Johanson", age: 20, grades: [85, 90, 78]},
    {id: 2, name: "Bryan Mule", age: 22, grades: [92, 88, 95]},
    {id: 3, name: "Charlie Patton", age: 25, grades: [76, 84, 80]},
    {id: 4, name: "Diana Scarlett", age: 23, grades: [90, 94, 87]},
    {id: 5, name: "Ethan Hunt", age: 21, grades: [88, 79, 91]} 
];

// Question 2: Calculate the average grade for each student
function calculateAverageGrades(students) {
    return students.map(student => {
        const total = student.grades.reduce((acc, grade) => acc + grade, 0);
        const average = total / student.grades.length;
        const rounded = parseFloat(average.toFixed(2)); // Round to 2 decimal places
        return {...student, averageGrade: rounded};
    });
}
// students with their average grades
const studentsWithAverages = calculateAverageGrades(students);
console.log(studentsWithAverages);


// Question 3: Filter students with average grade above 60
const getPassingStudents = studentsWithAverages.filter(student => student.averageGrade > 60);
console.log(getPassingStudents);

// Question 4: Find students class average grade
const classAverage = studentsWithAverages.reduce((acc, student) => acc + student.averageGrade, 0) / studentsWithAverages.length;
console.log(parseFloat(classAverage.toFixed(2))); // Round to 2 decimal places

// Question 5: Find the student by id 
const studentById = students.find(student => student.id === 3);
console.log(studentById); // {id: 3, name: "Charlie Patton", age: 25, grades: [76, 84, 80]}