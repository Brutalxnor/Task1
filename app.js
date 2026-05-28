
/* 1- The user enters the data of 10 people (id,first name,last name, age and city)
2- The user can view the data of all people or view the data of a specific person
3- The user can delete all people or delete a specific person
4- the user can view full name (first name + last name) and the city of each person */
const yargs = require('yargs/yargs')(process.argv.slice(2));
const task1 = require('./task1');

// Command 1: Add a person
yargs.command({
    command: 'add',
    describe: 'Add a person data',
    builder: {
        id: { describe: 'Person ID', id: true, type: 'number' },
        firstName: { describe: 'First Name', demandOption: true, type: 'string' },
        lastName: { describe: 'Last Name', demandOption: true, type: 'string' },
        age: { describe: 'Age', demandOption: true, type: 'number' },
        city: { describe: 'City', demandOption: true, type: 'string' }
    },
    handler(argv) {
        task1.addPerson(argv.id, argv.firstName, argv.lastName, argv.age, argv.city);
    }
});

// Command 2: View all data or a specific person by ID
yargs.command({
    command: 'view',
    describe: 'View all people or a specific person by ID',
    builder: {
        id: { describe: 'Person ID (Optional)', demandOption: false, type: 'number' }
    },
    handler(argv) {
        task1.viewData(argv.id);
    }
});

// Command 3: Delete all data or a specific person by ID
yargs.command({
    command: 'delete',
    describe: 'Delete all records or a specific person by ID',
    builder: {
        id: { describe: 'Person ID (Optional)', demandOption: false, type: 'number' }
    },
    handler(argv) {
        task1.deleteData(argv.id);
    }
});

// Command 4: View only full names and cities
yargs.command({
    command: 'viewSummary',
    describe: 'View full name and city of all people',
    handler() {
        task1.viewNamesAndCities();
    }
});

// Parse the arguments
yargs.parse();
    