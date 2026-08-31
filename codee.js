const form = document.getElementById("Registration Form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const Name = document.getElementById("Name").value;
    const Email = document.getElementById("Email").value;
    const SelectedEvent = document.getElementById("Event").value;

    alert("Thank you, " + Name + "! You have registered for the " +
        SelectedEvent + ". Confirmation sent to: " + Email);

});