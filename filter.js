const numbers = [1, 15, 3, 42, 8, 19, 7, 25, 11, 33]

// Найди все четные числа
const evenNumbers = numbers.filter(num => {
    return num % 2 === 0
})
console.log(evenNumbers)

// Найди числа больше 10
const bigNumbers = numbers.filter(num => {
    return num > 10
}) // твой код
console.log(bigNumbers)

const students = [
    { name: "Анна", age: 19, grade: 7, course: 2 },
    { name: "Диана", age: 17, grade: 8, course: 1 },
    { name: "Виктория", age: 21, grade: 5, course: 3 },
    { name: "Григорий", age: 18, grade: 9, course: 2 },
    { name: "Борис", age: 20, grade: 4, course: 3 },
    { name: "Евгений", age: 16, grade: 6, course: 1 },
]

// Найди студентов 18+ лет
const adults = students.filter(student => {
    return student.age > 18
})
console.log(adults)


// Найди студентов с оценкой 8+
const excellentStudents = students.filter(student => {
    return student.grade > 8
})
console.log(excellentStudents)


// Найди студентов 2 курса
const secondCourse = students.filter(student => {
    return student.course === 2
})
console.log(secondCourse)


// Найди взрослых студентов с оценкой выше 6
const adultGoodStudents = students.filter(student => {
    return student.age > 18 && student.grade > 6
})
console.log(adultGoodStudents)

