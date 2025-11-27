$(document).ready(function() {
    $(".manager").click(function() {
        $(this).siblings(".employee").toggleClass("highlight");
    });
    
    $(".employee").hover(
        function() {
            $(this).next(".contact-info").slideDown();
        },
        function() {
            $(this).next(".contact-info").slideUp();
        }
    );
    
    $(".department-header").click(function() {
        $(this).parent().children(".manager, .employee").css("background-color", "#c8e6c9");
    });
    
    function highlightRandomEmployee() {
        const employees = $(".employee");
        if (employees.length > 0) {
            const randomIndex = Math.floor(Math.random() * employees.length);
            const randomEmployee = $(employees[randomIndex]);
            
            randomEmployee.siblings(".employee").addClass("highlight");
        }
    }
    
    setTimeout(highlightRandomEmployee, 1000);
    
    $(".department-header").dblclick(function() {
        const department = $(this).parent();
        department.find(".manager, .employee, .contact-info").slideToggle();
    });
});