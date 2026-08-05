let sortName = document.querySelector("#sortName");
let sortAge = document.querySelector("#sortAge");
let sortMarks = document.querySelector("#sortMarks");

let studentList = document.querySelector("#studentList");

let studentData = [
    {
        name: "Hamza",
        age: 22,
        marks: 66,
    },
    {
        name: "Naitik",
        age: 21,
        marks: 86,
    },
    {
        name: "Fuzel",
        age: 21,
        marks: 76,
    },
    {
        name: "Kaish",
        age: 24,
        marks: 66,
    },
];

let renderUI = (studentData) => {
    studentList.innerHTML = "";
    studentData.forEach((data) => {
        let studentCard = document.createElement("div");
        studentCard.classList.add("student-card");

        let h3 = document.createElement("h3");
        let p = document.createElement("p");

        let span = document.createElement("span");
        span.classList.add("marks");

        h3.innerText = data.name;
        p.innerText = data.age;
        span.innerText = data.marks;

        studentCard.append(h3, p, span);
        studentList.appendChild(studentCard);

    })
}

renderUI(studentData);

sortName.addEventListener("click", (e) => {


    studentData.sort((a, b) => {
        return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
    });
    console.log(studentData);

    renderUI(studentData);
})

sortAge.addEventListener("click", () => {
    studentData.sort((a, b) => {
        return a.age - b.age;
    });
    renderUI(studentData);
});

sortMarks.addEventListener("click", () => {
    studentData.sort((a, b) => {
        return b.marks - a.marks;
    })
    renderUI(studentData);
})