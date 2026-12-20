// Contact form validation for Apex Technical Media Solutions

var form = document.getElementById("contactForm");
var firstName = document.getElementById("firstName");
var lastName = document.getElementById("lastName");
var city = document.getElementById("clientCity");
var zip = document.getElementById("clientZip");
var email = document.getElementById("clientEmail");
var phone = document.getElementById("clientPhone");
var service = document.getElementById("serviceType");
var targetDate = document.getElementById("targetDate");
var budget = document.getElementById("budget");
var details = document.getElementById("projectDetails");
var consent = document.getElementById("consent");
var feedback = document.getElementById("formFeedback");

// Capitalize the first letter of a string
function capitalizeFirst(value) {
    var trimmed = value.trim();
    if (trimmed.length === 0) {
        return "";
    }
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

// Auto-capitalize when the user leaves the field
firstName.onblur = function () {
    firstName.value = capitalizeFirst(firstName.value);
};

lastName.onblur = function () {
    lastName.value = capitalizeFirst(lastName.value);
};

city.onblur = function () {
    city.value = capitalizeFirst(city.value);
};

// Show or clear field error messages
function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.className = "input-error";
}

function clearError(input, errorId) {
    document.getElementById(errorId).textContent = "";
    input.className = "input-valid";
}

// Validate the form on submit
form.onsubmit = function (event) {
    event.preventDefault();
    var isValid = true;

    // Capitalize and check First Name
    firstName.value = capitalizeFirst(firstName.value);
    if (firstName.value.length < 2) {
        showError(firstName, "firstNameError", "Please enter your first name.");
        isValid = false;
    } else {
        clearError(firstName, "firstNameError");
    }

    // Capitalize and check Last Name
    lastName.value = capitalizeFirst(lastName.value);
    if (lastName.value.length < 2) {
        showError(lastName, "lastNameError", "Please enter your last name.");
        isValid = false;
    } else {
        clearError(lastName, "lastNameError");
    }

    // Capitalize and check City
    city.value = capitalizeFirst(city.value);
    if (city.value.length < 2) {
        showError(city, "clientCityError", "Please enter your city.");
        isValid = false;
    } else {
        clearError(city, "clientCityError");
    }

    // Check Zip Code (5 digits or ZIP+4)
    var zipPattern = /^\d{5}(-\d{4})?$/;
    if (!zipPattern.test(zip.value.trim())) {
        showError(zip, "clientZipError", "Enter a valid 5-digit zip code (e.g., 02115).");
        isValid = false;
    } else {
        clearError(zip, "clientZipError");
    }

    // Check Email
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
        showError(email, "clientEmailError", "Enter a valid email address.");
        isValid = false;
    } else {
        clearError(email, "clientEmailError");
    }

    // Check Phone Number
    var phonePattern = /^\d{3}-\d{3}-\d{4}$/;
    if (!phonePattern.test(phone.value.trim())) {
        showError(phone, "clientPhoneError", "Use the format 617-555-0199.");
        isValid = false;
    } else {
        clearError(phone, "clientPhoneError");
    }

    // Check Service dropdown
    if (service.value === "") {
        showError(service, "serviceTypeError", "Please select a service.");
        isValid = false;
    } else {
        clearError(service, "serviceTypeError");
    }

    // Check Target Date
    if (targetDate.value === "") {
        showError(targetDate, "targetDateError", "Please select a target date.");
        isValid = false;
    } else {
        clearError(targetDate, "targetDateError");
    }

    // Check Budget
    var budgetAmount = Number(budget.value);
    if (budget.value === "" || budgetAmount < 500 || budgetAmount > 25000) {
        showError(budget, "budgetError", "Enter a budget between $500 and $25,000.");
        isValid = false;
    } else {
        clearError(budget, "budgetError");
    }

    // Check Project Overview
    if (details.value.trim().length < 20) {
        showError(details, "projectDetailsError", "Please enter at least 20 characters.");
        isValid = false;
    } else {
        clearError(details, "projectDetailsError");
    }

    // Check Consent box
    if (!consent.checked) {
        document.getElementById("consentError").textContent = "Please agree to be contacted.";
        isValid = false;
    } else {
        document.getElementById("consentError").textContent = "";
    }

    // Display final status message
    feedback.style.display = "block";
    if (isValid) {
        feedback.className = "form-feedback success";
        feedback.textContent = "Thank you, " + firstName.value + " " + lastName.value + " from " + city.value + "! Your inquiry has been submitted.";
    } else {
        feedback.className = "form-feedback error";
        feedback.textContent = "Please fix the highlighted fields above and try again.";
    }
};

// Clear messages when Reset is clicked
form.onreset = function () {
    var errors = document.getElementsByClassName("error-message");
    for (var i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }

    var fields = [firstName, lastName, city, zip, email, phone, service, targetDate, budget, details];
    for (var j = 0; j < fields.length; j++) {
        fields[j].className = "";
    }

    feedback.style.display = "none";
    feedback.textContent = "";
};
