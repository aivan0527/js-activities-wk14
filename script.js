function startConfirmation() {
    let isUserConfirmed = confirm("Are you ready? (Click OK or Cancel)");

    const statusElement = document.getElementById('status-output');

    statusElement.textContent = "User confirmation status: " + isUserConfirmed;
    
    if (isUserConfirmed) {
        alert("User ready!");
    }
}
