const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chatHub")
    .build();

connection.on("ReceiveMessage", function (user, message) {
    const list = document.getElementById("messageList");
    const newItem = document.createElement("li");
    newItem.textContent = user + ": " + message;
    list.appendChild(newItem);
});

connection.start()
    .then(function () {
        console.log("Connected!");
        document.getElementById("sendButton").addEventListener("click", function () {
            const uName = document.getElementById("username").value;
            const mssg = document.getElementById("message").value;
            console.log("Button clicked", uName, mssg);
            connection.invoke("SendMessage", uName, mssg);
        });
    })
    .catch(function (err) {
        console.error("Connection failed: ", err);
    });