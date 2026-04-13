function enterSite(){
    window.location.href = "main.html";
}

function showGuestlist(){
    let box = document.getElementById("guestlistBox");

    if(box.style.display === "block"){
        box.style.display = "none";
    }else{
        box.style.display = "block";
    }
}

function selectEvent(eventName){
    localStorage.setItem("selectedEvent", eventName);
    window.location.href = "tickets.html";
}

document.addEventListener("DOMContentLoaded", function(){
    let eventTitle = document.getElementById("eventTitle");
    if(eventTitle){
        let selectedEvent = localStorage.getItem("selectedEvent");
        if(selectedEvent){
            eventTitle.textContent = selectedEvent;
        }
    }
});

function chooseTicket(ticketName){
    localStorage.setItem("selectedTicket", ticketName);
    window.location.href = "venue.html";
}

document.addEventListener("DOMContentLoaded", function(){
    let eventText = document.getElementById("venueEventTitle");
    let ticketText = document.getElementById("venueTicketTitle");

    if(eventText){
        let selectedEvent = localStorage.getItem("selectedEvent");
        if(selectedEvent){
            eventText.textContent = selectedEvent;
        }
    }

    if(ticketText){
        let selectedTicket = localStorage.getItem("selectedTicket");
        if(selectedTicket){
            ticketText.textContent = selectedTicket;
        }
    }
});

function generateQRPass(){
    let name = document.getElementById("attendeeName").value;
    let email = document.getElementById("attendeeEmail").value;
    let phone = document.getElementById("attendeePhone").value;

    if(name === "" || email === "" || phone === ""){
        alert("Please complete all attendee details first.");
        return;
    }

    let qrBox = document.getElementById("qrPassBox");
    let qrMsg = document.getElementById("qrPassMessage");

    qrBox.style.display = "block";
    qrMsg.innerHTML = "You're all set, " + name + "! Present this QR code at the check-in gate for entry.";
}

function sendMessage(){
    let msg = document.getElementById("contactMessage");
    msg.style.display = "block";
    msg.innerHTML = "✅ Message sent! The Nexus team will get back to you soon.";
}