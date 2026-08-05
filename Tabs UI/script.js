let aboutBtn = document.querySelector("#aboutBtn");
let projectBtn = document.querySelector("#projectBtn");
let contactBtn = document.querySelector("#contactBtn");

let content = document.querySelector("#content");

const tabs = [
    {
        button: aboutBtn,
        text: "This is about content."
    },
    {
        button: projectBtn,
        text: "This is project content."
    },
    {
        button: contactBtn,
        text: "This is contact details."
    }
];


aboutBtn.classList.add("active");
content.innerHTML = tabs[0].text;

tabs.map((tab) => {
    tab.button.addEventListener("click", () => {

        tabs.map((item) => {
            item.button.classList.remove("active");
        });

        tab.button.classList.add("active");
        content.innerHTML = tab.text;
    });
});