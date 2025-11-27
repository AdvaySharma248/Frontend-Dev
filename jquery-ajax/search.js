$(document).ready(function() {
    $("#searchInput").on("keyup", function() {
        const searchTerm = $(this).val().toLowerCase();
        let matchCount = 0;
        
        $(".course").each(function() {
            const keywords = $(this).data("keywords").toLowerCase();
            
            if (searchTerm === "" || keywords.includes(searchTerm)) {
                $(this).removeClass("hidden").addClass("match");
                matchCount++;
            } else {
                $(this).addClass("hidden").removeClass("match");
            }
        });
        
        $("#matchCount").text(matchCount);
    });
    
    $("#clearSearch").click(function() {
        $("#searchInput").val("");
        $(".course").removeClass("hidden match");
        $("#matchCount").text($(".course").length);
    });
    
    $("#matchCount").text($(".course").length);
});