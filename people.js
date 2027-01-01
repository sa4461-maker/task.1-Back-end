const fs = require('fs')

const FILE = 'people.json'
const MAX = 10

const load = () => {
    if (!fs.existsSync(FILE)) return []
    return JSON.parse(fs.readFileSync(FILE, 'utf-8'))
}

const save = (people) => {
    fs.writeFileSync(FILE, JSON.stringify(people, null, 2))
}

const addPerson = (id, fname, lname, age, city) => {
    const people = load()
    if (people.length >= MAX) return console.log(`You can only add ${MAX} people`)
    if (people.some(p => p.id === id)) return console.log('This id already exists')
    if (!Number.isInteger(age) || age <= 0) return console.log('Age must be a positive whole number')

    people.push({ id, fname, lname, age, city })
    save(people)
    console.log(`Person added (${people.length}/${MAX})`)
}

const readAll = () => {
    const people = load()
    if (people.length === 0) return console.log('No data found')
    console.table(people)
}

const readPerson = (id) => {
    const person = load().find(p => p.id === id)
    if (!person) return console.log('Person not found')
    console.log(person)
}

const deleteAll = () => {
    save([])
    console.log('All people deleted')
}

const deletePerson = (id) => {
    const people = load()
    const rest = people.filter(p => p.id !== id)
    if (rest.length === people.length) return console.log('Person not found')
    save(rest)
    console.log('Person deleted')
}

const listNames = () => {
    const people = load()
    if (people.length === 0) return console.log('No data found')
    people.forEach(p => console.log(`${p.fname} ${p.lname} - ${p.city}`))
}

module.exports = { addPerson, readAll, readPerson, deleteAll, deletePerson, listNames }
