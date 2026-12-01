// User input will always be read with textContent and not innerHTML

const deviceDialog = document.querySelector("#device-dialog");
const openDeviceDialog = document.querySelector("#open-device-dialog");
const closeDeviceDialog = document.querySelector("#close-device-dialog");
const addForm = document.querySelector("#add-device-form");
const editForm = document.querySelector("#edit-device-form");

// Render container
const container = document.querySelector("#device-container");


// Adding and closing form
openDeviceDialog.addEventListener("click", () => {
    deviceDialog.showModal();
});

closeDeviceDialog.addEventListener("click", () => {
    deviceDialog.close();
});

// Switching to edit tab
document.querySelector("#add").addEventListener("click", () => {
    addForm.hidden = false;
    editForm.hidden = true;
})

// Switching to add tab
document.querySelector("#edit").addEventListener("click", () => {
    addForm.hidden = true;
    editForm.hidden = false;
})

// Sample devices array (connections will be null for now)
const devices = [
    { name: "PC-A", type: "desktop", ip: "192.168.0.2", mask: "255.255.255.0", up: true, connections: null},
    { name: "Router-A", type: "router", ip: "192.168.0.1", mask: "255.255.255.0", up: true, connections: null },
    { name: "Switch-A", type: "switch", ip: "192.168.0.10", mask: "255.255.255.0", up: true, connections: null}
]


// Functions for reducing devices array to each device type (Human-Only)
    // Reduces the main devices array to separate arrays for each device type, which will then be passed to the render function
    // Inputs: devices array
    // Changes: creates or edits new arrays separated by device type, passed to render to change display

// Function to process form input to add devices
    // Adds a new device based on form inputs, then calls render to update the page
    // Inputs: add form
    // Changes: devices array, passed to render

// Function to process form input to edit devices
    // Edit current devices based on form inputs, then calls render to update the page
    // Inputs: current devices array, edit form
    // Changes: attributes of an object in the devices array, then calls render to update the page

// Render function