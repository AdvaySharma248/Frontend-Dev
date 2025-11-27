$(document).ready(function() {
    function validateName() {
        const name = $("#name").val().trim();
        if (name === "") {
            $("#name").addClass("invalid");
            $("#nameError").show();
            return false;
        } else {
            $("#name").removeClass("invalid");
            $("#nameError").hide();
            return true;
        }
    }
    
    function validateEmail() {
        const email = $("#email").val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            $("#email").addClass("invalid");
            $("#emailError").show();
            return false;
        } else {
            const existingEmails = ["user@example.com", "test@test.com"];
            if (existingEmails.includes(email)) {
                $("#email").addClass("invalid");
                $("#emailError").text("This email is already registered.").show();
                return false;
            } else {
                $("#email").removeClass("invalid");
                $("#emailError").text("Please enter a valid email address.").hide();
                return true;
            }
        }
    }
    
    function validatePassword() {
        const password = $("#password").val();
        if (password.length < 8) {
            $("#password").addClass("invalid");
            $("#passwordError").show();
            return false;
        } else {
            $("#password").removeClass("invalid");
            $("#passwordError").hide();
            return true;
        }
    }
    
    function validateConfirmPassword() {
        const password = $("#password").val();
        const confirmPassword = $("#confirmPassword").val();
        if (password !== confirmPassword) {
            $("#confirmPassword").addClass("invalid");
            $("#confirmPasswordError").show();
            return false;
        } else {
            $("#confirmPassword").removeClass("invalid");
            $("#confirmPasswordError").hide();
            return true;
        }
    }
    
    $("#name").blur(validateName);
    $("#email").blur(validateEmail);
    $("#password").blur(validatePassword);
    $("#confirmPassword").blur(validateConfirmPassword);
    
    $("#name").on("input", function() {
        if ($(this).hasClass("invalid")) {
            validateName();
        }
    });
    
    $("#email").on("input", function() {
        if ($(this).hasClass("invalid")) {
            validateEmail();
        }
    });
    
    $("#password").on("input", function() {
        if ($(this).hasClass("invalid")) {
            validatePassword();
        }
        if ($("#confirmPassword").hasClass("invalid")) {
            validateConfirmPassword();
        }
    });
    
    $("#confirmPassword").on("input", function() {
        if ($(this).hasClass("invalid")) {
            validateConfirmPassword();
        }
    });
    
    $("#registrationForm").submit(function(event) {
        event.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        
        if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
            $("#successMessage").slideDown();
            $("#registrationForm")[0].reset();
            $("input").removeClass("invalid");
            $(".error-message").hide();
            
            setTimeout(function() {
                $("#successMessage").slideUp();
            }, 5000);
        }
    });
});