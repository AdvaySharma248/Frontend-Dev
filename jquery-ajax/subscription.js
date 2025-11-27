$(document).ready(function() {
    $(".subscribe-btn").click(function() {
        const item = $(this).closest(".subscription-item");
        item.addClass("subscribed");
        showSuccessMessage("Subscribed to " + item.data("topic") + " successfully!");
    });
    
    $(".unsubscribe-btn").click(function() {
        const item = $(this).closest(".subscription-item");
        item.removeClass("subscribed");
        showSuccessMessage("Unsubscribed from " + item.data("topic") + " successfully!");
    });
    
    $("#addTopic").click(function() {
        const topicName = $("#newTopic").val().trim();
        if (topicName) {
            const newItem = `
                <div class="subscription-item" data-topic="${topicName.toLowerCase()}">
                    <span>${topicName}</span>
                    <div>
                        <button class="subscribe-btn btn">Subscribe</button>
                        <button class="unsubscribe-btn btn unsubscribe">Unsubscribe</button>
                    </div>
                </div>
            `;
            
            $(".subscription-panel").append(newItem);
            $("#newTopic").val("");
            
            $(".subscription-panel").find(".subscribe-btn:last").on("click", function() {
                const item = $(this).closest(".subscription-item");
                item.addClass("subscribed");
                showSuccessMessage("Subscribed to " + item.data("topic") + " successfully!");
            });
            
            $(".subscription-panel").find(".unsubscribe-btn:last").on("click", function() {
                const item = $(this).closest(".subscription-item");
                item.removeClass("subscribed");
                showSuccessMessage("Unsubscribed from " + item.data("topic") + " successfully!");
            });
            
            showSuccessMessage("New topic '" + topicName + "' added successfully!");
        }
    });
    
    $(".subscription-panel").on("click", ".remove-topic", function() {
        const item = $(this).closest(".subscription-item");
        const topicName = item.data("topic");
        item.remove();
        showSuccessMessage("Topic '" + topicName + "' removed successfully!");
    });
    
    function showSuccessMessage(message) {
        $("#successMessage").text(message).slideDown().delay(3000).slideUp();
    }
    
    $(".subscription-item").each(function() {
        $(this).append('<button class="remove-topic btn unsubscribe" style="margin-left: 10px;">Remove</button>');
    });
    
    $(".subscription-panel").on("click", ".remove-topic", function() {
        const item = $(this).closest(".subscription-item");
        const topicName = item.data("topic");
        item.off(); // Detach events
        item.remove();
        showSuccessMessage("Topic '" + topicName + "' removed successfully!");
    });
});