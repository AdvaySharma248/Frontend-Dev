$(document).ready(function() {
    $(".question").click(function() {
        $(this).siblings(".answer").slideToggle();
    });
    
    $(".question").hover(
        function() {
            $(this).css("color", "#0066cc");
        },
        function() {
            $(this).css("color", "inherit");
        }
    );
    
    $(".question").dblclick(function() {
        $(".answer").slideUp();
    });
    
    $(".answer-input").focus(function() {
        $(this).closest(".faq-item").find(".question").css("background-color", "#cce5ff");
    });
    
    $(".answer-input").blur(function() {
        $(this).closest(".faq-item").find(".question").css("background-color", "");
    });
});