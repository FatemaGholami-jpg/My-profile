
alert("Hi Java verbunden");

let name = "sara";
let age = "20";

if (age >=18) {
    console.log("ejazeh worod nadari");
    } else {
        console.log("sen kafi nist");
    }

     document.getElementById("myBtn").addEventListener("click", function() {
       let text = document.getElementById("text").innerText = "Vasieat: faal shod";
             document.body.style.backgroundColor = "blue";
       text.style.color = "green"
        

        })

       document.getElementById("myBtn").addEventListener("click", function() {
       let text = document.getElementById("text");
       
       if (text.style.color === "green") {
        text.style.color ="red";
        text.innerText = "khamosh shod";
       } else  {
        text.style.color = "green";
        text.innerText = "roshan shod";
       }
      
    });

    document.getElementById("btn").addEventListener("click" , function () {
        let name = document.getElementById("nameInput").value;
        document.getElementById("result").innerText = "salam" + name;
    });
    console.log("JS is working");

    document.getElementById("checkBtn").addEventListener("click", function () {
        let age = document.getElementById("ageInput").value;

        if (age >= 21) {
            document.getElementById("message").innerText = "ejaeh dari vared beshi";
        } else {
            document.getElementById("message").innerText = "sen kafi nist";
        }
    });

    document.getElementById("addBtn").addEventListener("click" , function () {
        let task = document.getElementById("taskInput").value;

        if (task === "") {
            alert("chizi naneveshti!");
        } else {
            let li = document.createElement("li");
            li.innerText = task;

            li.addEventListener("click" , function () {
                if (li.style.textDecoration === "line-through") {
                    li.style.textDecoration = "none";
                } else {
                    li.style.textDecoration = "line-through";
                }
            });

     li.addEventListener("dblclick", function () {
                li.remove();
            });

             document.getElementById("taskList").appendChild(li);
            document.getElementById("taskInput").value = "";

        }
    });
    document.getElementById("taskInput").addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            document.getElementById("addBtn").click();
        }
    });


    