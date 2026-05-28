const fs = require('fs');

const DATA_FILE = 'data.json';

// Helper function to load existing data
const loadData = () => {
    try {
        const dataBuffer = fs.readFileSync(DATA_FILE);
        return JSON.parse(dataBuffer.toString());
    } catch (e) {
        return []; // Return empty array if file doesn't exist yet
    }
};

// Helper function to save data
const saveData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// 1. Add a person
const addPerson = (id, firstName, lastName, age, city) => {
    const data = loadData();
    
    // Check for duplicate ID
    const duplicateCheck = data.find(person => person.id === id);
    if (duplicateCheck) {
        console.log(`Error: Person with ID ${id} already exists.`);
        return;
    }

    data.push({ id, firstName, lastName, age, city });
    saveData(data);
    console.log(`Successfully added ${firstName} ${lastName}.`);
};

// 2. View all people or a specific person
const viewData = (id) => {
    const data = loadData();

    if (id) {
        const person = data.find(p => p.id === id);
        if (person) {
            console.log("Person Found:", person);
        } else {
            console.log(`No person found with ID: ${id}`);
        }
    } else {
        console.log("All People:", data);
    }
};

// 3. Delete all people or a specific person
const deleteData = (id) => {
    let data = loadData();

    if (id) {
        const initialLength = data.length;
        data = data.filter(p => p.id !== id);
        
        if (data.length < initialLength) {
            saveData(data);
            console.log(`Person with ID ${id} deleted successfully.`);
        } else {
            console.log(`No person found with ID: ${id}`);
        }
    } else {
        saveData([]);
        console.log("All records deleted successfully.");
    }
};

// 4. View full name and city of each person
const viewNamesAndCities = () => {
    const data = loadData();
    if (data.length === 0) {
        console.log("No data found.");
        return;
    }
    
    console.log("--- Names and Cities ---");
    data.forEach(person => {
        console.log(`Name: ${person.firstName} ${person.lastName} | City: ${person.city}`);
    });
};

// Exporting all functions
module.exports = {
    addPerson,
    viewData,
    deleteData,
    viewNamesAndCities
};