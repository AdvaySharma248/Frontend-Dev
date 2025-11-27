$(document).ready(function() {
    // Display personalized greeting based on time of day
    function displayGreeting() {
        const now = new Date();
        const hour = now.getHours();
        let greeting = "";
        
        if (hour < 12) {
            greeting = "Good Morning! Welcome to our website!";
        } else if (hour < 18) {
            greeting = "Good Afternoon! Welcome to our website!";
        } else {
            greeting = "Good Evening! Welcome to our website!";
        }
        
        $("#greeting").text(greeting);
    }
    
    // Initial greeting display
    displayGreeting();
    
    // Change greeting to motivational quote
    const quotes = [
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Innovation distinguishes between a leader and a follower. - Steve Jobs",
        "Your time is limited, don't waste it living someone else's life. - Steve Jobs",
        "Stay hungry, stay foolish. - Steve Jobs",
        "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"
    ];
    
    $("#changeGreeting").click(function() {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        $("#greeting").text(randomQuote);
    });
    
    // Toggle welcome message visibility
    $("#toggleWelcome").click(function() {
        $("#welcomeMessage").toggle();
    });
    
    // Show alert when greeting is clicked
    $("#greeting").click(function() {
        alert("Greetings! Hope you have a wonderful day!");
    });
});