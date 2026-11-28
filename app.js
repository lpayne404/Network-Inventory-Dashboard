const deviceDialog = document.querySelector("#device-dialog");
const openDeviceDialog = document.querySelector("#open-device-dialog");
const closeDeviceDialog = document.querySelector("#close-device-dialog");

openDeviceDialog.addEventListener("click", () => {
    deviceDialog.showModal();
});

closeDeviceDialog.addEventListener("click", () => {
    deviceDialog.close();
});
