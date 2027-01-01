const yargs = require('yargs')
const { hideBin } = require('yargs/helpers')
const people = require('./people')

const idOption = { id: { type: 'string', demandOption: true, describe: 'Person id' } }

yargs(hideBin(process.argv))
    .command('add', 'Add a person', {
        ...idOption,
        fname: { type: 'string', demandOption: true, describe: 'First name' },
        lname: { type: 'string', demandOption: true, describe: 'Last name' },
        age: { type: 'number', demandOption: true, describe: 'Age' },
        city: { type: 'string', demandOption: true, describe: 'City' }
    }, (argv) => people.addPerson(argv.id, argv.fname, argv.lname, argv.age, argv.city))
    .command('readAll', 'Show all people', {}, () => people.readAll())
    .command('read', 'Show one person', idOption, (argv) => people.readPerson(argv.id))
    .command('deleteAll', 'Delete all people', {}, () => people.deleteAll())
    .command('delete', 'Delete one person', idOption, (argv) => people.deletePerson(argv.id))
    .command('list', 'Show full name and city', {}, () => people.listNames())
    .demandCommand(1, 'Please enter a command')
    .strict()
    .help()
    .parse()
