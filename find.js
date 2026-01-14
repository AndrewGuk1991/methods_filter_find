const numbers = [1, 15, 3, 42, 8, 19, 7, 25, 11, 33]

// Найди первое число больше 20
const firstBig = numbers.find(num => {
    return num > 20
})
console.log(firstBig)

const students = [
    { name: "Анна", age: 19, grade: 7, course: 2 },
    { name: "Диана", age: 17, grade: 8, course: 1 },
    { name: "Виктория", age: 21, grade: 5, course: 3 },
    { name: "Григорий", age: 18, grade: 9, course: 2 },
    { name: "Борис", age: 20, grade: 4, course: 3 },
    { name: "Евгений", age: 16, grade: 6, course: 1 },
]

// Найди студента по имени 'Виктория'
const victoria = students.find(s => {
    return s.name === 'Виктория'
})
console.log(victoria)

// Найди первого студента с оценкой 8+
const firstExcellent = students.find(s => {
    return s.grade > 8
})
console.log(firstExcellent)

// Попытайся найти студента младше 16 лет
const tooYoung = students.find(s => {
    return s.age < 16
})
console.log(tooYoung) // должно быть undefined
