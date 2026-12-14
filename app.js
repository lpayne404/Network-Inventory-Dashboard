// User input will always be read with textContent and not innerHTML

// Declarations
const deviceDialog = document.querySelector("#device-dialog");
const openDeviceDialog = document.querySelector("#open-device-dialog");
const closeDeviceDialog = document.querySelector("#close-device-dialog");
const addForm = document.querySelector("#add-device-form");
const editForm = document.querySelector("#edit-device-form");
const endpointsButton = document.querySelector("#endpoints");
const switchesButton = document.querySelector("#switches");
const routersButton = document.querySelector("#routers");
const allButton = document.querySelector("#all");
let deviceGrid = document.querySelector(".device-grid");

// Opening and closing form
openDeviceDialog.addEventListener("click", () => {
    deviceDialog.showModal();
});

closeDeviceDialog.addEventListener("click", () => {
    deviceDialog.close();
});

// Sample devices array
let devices = [
    { name: "PC-A", type: "desktop", img: "icons/workstation.png", ip: "192.168.0.2", mask: "255.255.255.0", up: true },
    { name: "Router-A", type: "router", img: "icons/router.png", ip: "192.168.0.1", mask: "255.255.255.0", up: true },
    { name: "Switch-A", type: "switch", img: "icons/workgroup-switch.png", ip: "192.168.0.10", mask: "255.255.255.0", up: true }
]

// Human-Only start
// Default to viewing all devices
let active = devices;
// Render preloaded devices
render(active);

function devices_to_endpoints(devices) {
    const endpoints = devices.filter((n) => n.type === "desktop" || n.type === "laptop");
    return endpoints;
}

function devices_to_switches(devices) {
    const switches = devices.filter((n) => n.type === "switch");
    return switches;
}

function devices_to_routers(devices) {
    const routers = devices.filter((n) => n.type === "router");
    return routers;
}

//Event listeners for each device button
allButton.addEventListener("click", () => {
    active = devices;
    render(active);
})

endpointsButton.addEventListener("click", () => {
    active = devices_to_endpoints(devices);
    render(active);
})

switchesButton.addEventListener("click", () => {
    active = devices_to_switches(devices);
    render(active);
})

routersButton.addEventListener("click", () => {
    active = devices_to_routers(devices);
    render(active);
})

// Human-Only end

// Declaration for forms
const addName = document.querySelector("#device-name");
const addType = document.querySelector("#device-type");
const addIP = document.querySelector("#ip");
const addMask = document.querySelector("#mask");
const addStatus = document.querySelector("#status");

const devicePicker = document.querySelector("#select-device");
const editName = document.querySelector("#edit-device-name");
const editType = document.querySelector("#edit-device-type");
const editIP = document.querySelector("#edit-ip");
const editMask = document.querySelector("#edit-mask");
const editStatus = document.querySelector("#edit-status");
const editSubmit = document.querySelector("#submit-edit");

// Declare icon paths for easier usage
const deviceIcons = {
    desktop: "icons/workstation.png",
    laptop: "icons/laptop.png",
    switch: "icons/workgroup-switch.png",
    router: "icons/router.png"
};


// New tab switchers, edit form now has function to fill fields for each device
document.querySelector("#add").addEventListener("click", () => {
    addForm.hidden = false;
    editForm.hidden = true;
});

document.querySelector("#edit").addEventListener("click", () => {
    // Reset fields then loop through each device and add them as options in devicePicker
    devicePicker.replaceChildren();
    devices.forEach((device, index) => {
        devicePicker.add(new Option(device.name, String(index)));
    });

    addForm.hidden = true;
    editForm.hidden = false;
    fillEditFields();
});

// Fill device fields when changing selected device to edit
devicePicker.addEventListener("change", fillEditFields);


// Funtion that fills the edit fields
function fillEditFields() {
    const device = devices[devicePicker.selectedIndex];
    editSubmit.disabled = !device;

    // Clear if empty
    if (!device) {
        editForm.reset();
        return;
    }

    // Change each field to the value stored in devices
    editName.value = device.name;
    editType.value = device.type;
    editIP.value = device.ip;
    editMask.value = device.mask;
    editStatus.checked = device.up;
}

// Add new devices from form input
addForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Select error element and clear any previous messages
    const error = event.currentTarget.querySelector(".form-error");
    error.textContent = "";

    // Input validation
    if (!checkIP(addIP.value)) {
        // If checkIP returns false, send an error message, focus on the field, and abort the rest of the event listener. Same process for the rest of the checks.
        error.textContent = "Please enter a valid IPv4 address.";
        addIP.focus();
        return;
    }

    if (!checkMask(addMask.value)) {
        error.textContent = "Please enter a valid subnet mask.";
        addMask.focus();
        return;
    }

    if (!checkName(addName.value)) {
        error.textContent = "Device name cannot be blank or greater than 64 characters.";
        addName.focus();
        return;
    }

    if (!checkDeviceType(addType.value)) {
        error.textContent = "Please select a valid device type";
        addType.focus();
        return;

    }

    // Add new device (Don't forget to trim)
    devices.push({
        name: addName.value.trim(),
        type: addType.value,
        img: deviceIcons[addType.value],
        ip: addIP.value.trim(),
        mask: addMask.value.trim(),
        up: addStatus.checked
    });

    // Clear form fields
    addForm.reset();
    // Close popup
    deviceDialog.close();
    // Filter by all and render
    allButton.click();
});

// Edit devices upon submitting
editForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Select error element and clear any previous messages
    const error = event.currentTarget.querySelector(".form-error");
    error.textContent = "";

    // Return if no device
    const device = devices[devicePicker.selectedIndex];
    if (!device) {
        return;
    }

    // Input validation, follows same pattern as add form
    if (!checkIP(editIP.value)) {
        error.textContent = "Please enter a valid IPv4 address.";
        editIP.focus();
        return;
    }

    if (!checkMask(editMask.value)) {
        error.textContent = "Please enter a valid subnet mask.";
        editMask.focus();
        return;
    }

    if (!checkName(editName.value)) {
        error.textContent = "Device name cannot be blank or greater than 64 characters.";
        editName.focus();
        return;
    }

    if (!checkDeviceType(editType.value)) {
        error.textContent = "Please select a valid device type.";
        editType.focus();
        return;
    }

    // Change device settings (Don't forget to trim)
    device.name = editName.value.trim();
    device.type = editType.value;
    device.img = deviceIcons[editType.value];
    device.ip = editIP.value.trim();
    device.mask = editMask.value.trim();
    device.up = editStatus.checked;

    // Close form
    deviceDialog.close();
    // Filter to all and render
    allButton.click();
});

// New render function to ensure secure code (this one uses textContent instead of InnerHTML)
function render(devicesToRender) {
    // Clear grid
    deviceGrid.replaceChildren();

    // Leave a message if no devices are found
    if (devicesToRender.length === 0) {
        const card = document.createElement("li");
        const paragraph = document.createElement("p");
        paragraph.textContent = "No devices found in this category.";
        card.appendChild(paragraph);
        deviceGrid.appendChild(card);
        return;
    }

    // Loop through each device selected
    for (const device of devicesToRender) {

        // Create a new li
        const card = document.createElement("li");
        // Create a new img
        const icon = document.createElement("img");
        // Set img src to correct path
        icon.src = device.img;
        icon.alt = device.type;
        icon.width = 100;
        icon.height = 100;
        // Append the new img to the new li
        card.appendChild(icon);

        // Create array for device details
        const details = [
            `Device Name: ${device.name}`,
            `IP: ${device.ip}`,
            `Mask: ${device.mask}`,
            `Online: ${device.up}`
        ];

        // Loop through each detail and create its own p element for each
        for (const detail of details) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        }

        // Add the li to the ul
        deviceGrid.appendChild(card);
    }
}


// Input validation

// List of all valid subnet masks
const validMasks = [
    "0.0.0.0",
    "128.0.0.0",
    "192.0.0.0",
    "224.0.0.0",
    "240.0.0.0",
    "248.0.0.0",
    "252.0.0.0",
    "254.0.0.0",
    "255.0.0.0",
    "255.128.0.0",
    "255.192.0.0",
    "255.224.0.0",
    "255.240.0.0",
    "255.248.0.0",
    "255.252.0.0",
    "255.254.0.0",
    "255.255.0.0",
    "255.255.128.0",
    "255.255.192.0",
    "255.255.224.0",
    "255.255.240.0",
    "255.255.248.0",
    "255.255.252.0",
    "255.255.254.0",
    "255.255.255.0",
    "255.255.255.128",
    "255.255.255.192",
    "255.255.255.224",
    "255.255.255.240",
    "255.255.255.248",
    "255.255.255.252",
    "255.255.255.254",
    "255.255.255.255"
]

function checkIP(ipAddress) {
    // Remove beginning and ending whitespace
    // Must be in xxx.xxx.xxx.xxx format
    // xxx can be from 0-255
    // Split each section into a separate array element
    const parts = ipAddress.trim().split(".");

    // Check that there are exactly 4 parts and that each part passes validation
    return parts.length === 4 && parts.every(part =>
        // Only contains decimal digits with no leading zeroes. Must not exceed 255
        /^(0|[1-9][0-9]{0,2})$/.test(part) && Number(part) <= 255
    );
    
}

function checkMask(subnetMask) {
    // Remove beginning and ending whitespace
    subnetMask = subnetMask.trim();
    // Must be in xxx.xxx.xxx.xxx format
    // Can be from /0 to /32
    return validMasks.includes(subnetMask);
}

function checkName(deviceName) {
    // Remove beginning and ending whitespace
    deviceName = deviceName.trim();
    // Reject blank names
    if (deviceName === "") {
        return false;
    }
    // Max length 64 characters
    if (deviceName.length > 64) {
        return false;
    }
    return true;
}

// List of valid device types
const validTypes = [
    "desktop",
    "laptop",
    "switch",
    "router"
]

function checkDeviceType(deviceType) {
    // Must be one of the 4 allowed device types
    return validTypes.includes(deviceType);
}