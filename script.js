
alert("Hi Java verbunden");

let name = "sara";
let age = "20";

if (age >=18) {
    console.log("du darfst nicht rein");
    } else {
        console.log("dein Alter ist noch klein");
    }

     document.getElementById("myBtn").addEventListener("click", function() {
       let text = document.getElementById("text").innerText = "Status: aktiviert";
             document.body.style.backgroundColor = "blue";
       text.style.color = "green"
        

        })

       document.getElementById("myBtn").addEventListener("click", function() {
       let text = document.getElementById("text");
       
       if (text.style.color === "green") {
        text.style.color ="red";
        text.innerText = "ausgeschaltet";
       } else  {
        text.style.color = "green";
        text.innerText = "eingeschaltet";
       }
      
    });

    document.getElementById("btn").addEventListener("click" , function () {
        let name = document.getElementById("nameInput").value;
        document.getElementById("result").innerText = "Hi" + name;
    });
    console.log("JS is working");

    document.getElementById("checkBtn").addEventListener("click", function () {
        let age = document.getElementById("ageInput").value;

        if (age >= 21) {
            document.getElementById("message").innerText = "du darfst rein";
        } else {
            document.getElementById("message").innerText = "dein Alter reicht nicht";
        }
    });

    document.getElementById("addBtn").addEventListener("click" , function () {
        let task = document.getElementById("taskInput").value;

        if (task === "") {
            alert("nix geschrieben!");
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


    
