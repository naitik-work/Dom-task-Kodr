let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let bioInput = document.querySelector("#bio");
let timer;


let savedData = JSON.parse(localStorage.getItem("formData")) || [];

if (savedData) {
    nameInput.value = savedData.name || "";
    emailInput.value = savedData.email || "";
    bioInput.value = savedData.bio || "";
}


function saveData() {
    const formData = {
        name: nameInput.value,
        email: emailInput.value,
        bio: bioInput.value,
    }

    localStorage.setItem("formData", JSON.stringify(formData));
    console.log("Auto Save is working hamza bro !");
}


function autoSave() {
    clearInterval(timer);
    timer = setTimeout(() => {
        saveData();
    }, 500)
}



nameInput.addEventListener("input", autoSave);
emailInput.addEventListener("input", autoSave);
bioInput.addEventListener("input", autoSave);