const deviceDialog = document.querySelector("#device-dialog");
const openDeviceDialog = document.querySelector("#open-device-dialog");
const closeDeviceDialog = document.querySelector("#close-device-dialog");
const addForm = document.querySelector("#add-device-form");
const editForm = document.querySelector("#edit-device-form");


// Adding and closing form
openDeviceDialog.addEventListener("click", () => {
    deviceDialog.showModal();
});

closeDeviceDialog.addEventListener("click", () => {
    deviceDialog.close();
});

//Switching to edit tab
document.querySelector("#add").addEventListener("click", () => {
    addForm.hidden = false;
    editForm.hidden = true;
})

//Switching to add tab
document.querySelector("#edit").addEventListener("click", () => {
    addForm.hidden = true;
    editForm.hidden = false;
})
