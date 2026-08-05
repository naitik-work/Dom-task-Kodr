let file = document.querySelector("#imageInput");
let message = document.querySelector("#message");
let previewContainer = document.querySelector("#previewContainer");

let imageURL = "";

file.addEventListener("change", (e) => {
    previewContainer.innerHTML = "";
    message.textContent = "";

    if (imageURL) {
        URL.revokeObjectURL(imageURL);
    }

    let selectedFile = e.target.files[0];

    if (!selectedFile) {
        return;
    }
    if (selectedFile.type !== "image/png" && selectedFile.type !== "image/jpeg") {
        message.textContent = "Only PNG and JPEG images are allowed.";
        return;
    }
    if (selectedFile.size > 2 * 1024 * 1024) {
        message.textContent = "Image size must be less than 2MB.";
        return;
    }

    imageURL = URL.createObjectURL(selectedFile);
    let img = document.createElement("img");
    img.src = imageURL;
    img.alt = "Image Preview";
    previewContainer.appendChild(img);
});