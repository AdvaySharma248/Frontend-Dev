$(document).ready(function() {
    $("#addPost").click(function() {
        const newPost = `
            <div class="post">
                <div class="post-title">New Blog Post</div>
                <div class="post-content">This is a newly added blog post. You can edit this content as needed.</div>
                <div class="post-tags">
                    <span class="tag">New</span>
                </div>
            </div>
        `;
        $(".blog-posts").append(newPost);
    });
    
    $("#prependFeatured").click(function() {
        const featuredPost = `
            <div class="post featured-post">
                <div class="post-title">🌟 Featured Post: Important Announcement</div>
                <div class="post-content">This is a featured post that appears at the top of the blog. It has special styling to make it stand out.</div>
                <div class="post-tags">
                    <span class="tag">Featured</span>
                    <span class="tag">Announcement</span>
                </div>
            </div>
        `;
        $(".blog-posts").prepend(featuredPost);
    });
    
    $("#removeLast").click(function() {
        $(".blog-posts .post:last").remove();
    });
    
    $("#submitPost").click(function() {
        const title = $("#postTitle").val();
        const content = $("#postContent").val();
        const tags = $("#postTags").val();
        
        if (title && content) {
            let tagsHTML = "";
            if (tags) {
                const tagArray = tags.split(",");
                tagsHTML = '<div class="post-tags">';
                tagArray.forEach(function(tag) {
                    tagsHTML += `<span class="tag">${tag.trim()}</span>`;
                });
                tagsHTML += "</div>";
            }
            
            const newPost = `
                <div class="post">
                    <div class="post-title">${title}</div>
                    <div class="post-content">${content}</div>
                    ${tagsHTML}
                </div>
            `;
            
            $(".blog-posts").append(newPost);
            
            $("#postTitle").val("");
            $("#postContent").val("");
            $("#postTags").val("");
        }
    });
    
    function highlightKeywordPosts() {
        $(".post").each(function() {
            const content = $(this).find(".post-content").text();
            if (content.toLowerCase().includes("jquery")) {
                $(this).addClass("highlight");
            }
        });
    }
    
    highlightKeywordPosts();
    
    $("#submitPost").click(function() {
        setTimeout(highlightKeywordPosts, 100);
    });
});