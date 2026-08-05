let commentInput = document.querySelector("#commentInput");
let commentBtn = document.querySelector("#commentBtn");
let commentContainer = document.querySelector("#commentContainer");

let commentArray = JSON.parse(localStorage.getItem("comments")) || [];
let replyArray = JSON.parse(localStorage.getItem("replyData")) || [];

let id = commentArray.length;
let replyId = replyArray.length;

let renderUI = (commentArray) => {
    commentContainer.innerHTML = "";
    commentArray.map((comment) => {
        let commentDiv = document.createElement("div");
        let p = document.createElement("p");
        let replyBtn = document.createElement("span");
        let commentId = comment.id;

        commentDiv.classList.add("comment");
        p.innerText = comment.text;
        replyBtn.innerText = "reply";
        replyBtn.classList.add("reply")

        commentDiv.append(p, replyBtn);
        commentContainer.appendChild(commentDiv);


        replyBtn.addEventListener("click", (e) => {
            let inputTag = document.createElement("input");
            inputTag.classList.add("replyTag");
            commentDiv.appendChild(inputTag);

            inputTag.addEventListener("change", (event) => {
                let replyValue = event.target.value;
                let saveReply = document.createElement("span");
                commentDiv.removeChild(inputTag);
                replyId++;

                let replyObj = {
                    replyValue,
                    commentId,
                    replyId,
                }

                replyArray.push(replyObj);
                localStorage.setItem("replyData", JSON.stringify(replyArray));

                comment.replies.push(replyObj);

                localStorage.setItem("comments", JSON.stringify(commentArray));

                saveReply.innerText = replyValue;
                commentDiv.append(saveReply);
            })
        })
        let replies = replyArray.filter(r => r.commentId === comment.id);
        replies.forEach(reply => {
            let span = document.createElement("span");
            span.innerText = reply.replyValue;
            commentDiv.appendChild(span);
        });
    })
}


commentBtn.addEventListener("click", (e) => {
    let text = commentInput.value;
    if (text.trim() !== "") {
        id++;
    } else {
        return alert("Enter some comments")
    }

    let obj = {
        text,
        id,
        replies: []
    }

    commentInput.value = "";
    commentArray.push(obj);
    localStorage.setItem("comments", JSON.stringify(commentArray));

    renderUI(commentArray);
})



renderUI(commentArray);

