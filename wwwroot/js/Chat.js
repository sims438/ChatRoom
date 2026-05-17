const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chatHub")
    .build();
const uNameElement = document.getElementById("username");
const mssgElement = document.getElementById("message");
const bttnElement = document.getElementById("sendButton");
connection.on("ReceiveMessage", function (user, message) {
    const list = document.getElementById("messageList");
    const newItem = document.createElement("li");
    newItem.textContent = user + ": " + message;
    list.appendChild(newItem);
});

function checkInputsAndDisableButton() {
    const uName = uNameElement.value.trim();
    const mssg = mssgElement.value.trim();
    bttnElement.disabled = !uName || !mssg;   
}

function sendMessage(uName,mssg) {
    connection.invoke("SendMessage", uName, mssg)
        .then(() => {
            console.log("Message sent successfully");
            mssgElement.value = '';
            checkInputsAndDisableButton();
        })
        .catch(err => {
            console.error("Failed to send message:", err);
        });
}

uNameElement.addEventListener("input", checkInputsAndDisableButton);
mssgElement.addEventListener("input", checkInputsAndDisableButton);
mssgElement.addEventListener("keydown", function (event)
{
    if (event.key == "Enter") {
        checkInputsAndDisableButton();
        const uName = uNameElement.value;
        const mssg = mssgElement.value;
        sendMessage(uName, mssg);      
    }
})
checkInputsAndDisableButton();
connection.start()
    .then(function () {
        console.log("Connected!");
         bttnElement.addEventListener("click", function () {          
            const uName = uNameElement.value;    
            const mssg = mssgElement.value;
            
            console.log("Button clicked", uName, mssg);
            // Add error handling here
             sendMessage(uName, mssg);
        });
    })
    .catch(function (err) {
        console.error("Connection failed: ", err);
    });