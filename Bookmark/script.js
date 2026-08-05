let title = document.querySelector("#title");
let url = document.querySelector("#url");
let saveBtn = document.querySelector("#saveBtn");
let bookmarkList = document.querySelector("#bookmarkList");

let bookMarks = [];

function handleSubmit() {
  const titleValue = title.value;
  const urlValue = url.value;

  if (titleValue === "" || urlValue === "") {
    alert("Please fill all fields");
    return;
  }

  if (!urlValue.startsWith("http")) {
    alert("Please enter a valid URL");
    return;
  }

  const bookmark = {
    title: titleValue,
    url: urlValue,
  };

  bookMarks.push(bookmark);

  console.log(titleValue);
  console.log(urlValue);

  localStorage.setItem("bookmarks", JSON.stringify(bookMarks));


  title.value = "";
  url.value = "";

  renderBookmarks();
}

const storedBookmarks= JSON.parse(localStorage.getItem("bookmarks"));
if(storedBookmarks){
    bookMarks= storedBookmarks;
    renderBookmarks();
}



function renderBookmarks(){
    bookmarkList.innerHTML="";
    bookMarks.forEach((bookmark)=>{

        const li= document.createElement("li");
        const link= document.createElement("a");
        link.textContent= bookmark.title;
        link.href= bookmark.url;
        link.target= "_blank";

        li.appendChild(link);
        bookmarkList.appendChild(li);
    })
}

saveBtn.addEventListener("click", handleSubmit);
