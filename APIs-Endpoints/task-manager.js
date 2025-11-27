$(document).ready(function() {
    loadTasks()
    
    $('#sortFilter').change(function() {
        const filter = $(this).val()
        loadTasks(filter)
    })
    
    function loadTasks(filter = '') {
        let url = 'http://localhost:3003/tasks'
        if (filter) {
            url += '?' + filter
        }
        
        $.ajax({
            url: url,
            method: 'GET',
            success: function(tasks) {
                displayTasks(tasks)
            },
            error: function() {
                $('#taskList').html('<div>Error loading tasks</div>')
            }
        })
    }
    
    function displayTasks(tasks) {
        let html = ''
        
        tasks.forEach(function(task) {
            const priorityClass = task.completed ? 'task-completed' : `task-${task.priority}`
            const titleClass = task.completed ? 'task-title completed' : 'task-title'
            const priorityBadgeClass = `priority-badge priority-${task.priority}`
            const priorityText = task.priority.charAt(0).toUpperCase() + task.priority.slice(1)
            
            html += `
                <div class="task-item ${priorityClass}">
                    <div class="${titleClass}">
                        ${task.title}
                        <span class="${priorityBadgeClass}">${priorityText}</span>
                    </div>
                    <input type="checkbox" ${task.completed ? 'checked' : ''} 
                           onchange="toggleTaskCompletion(${task.id}, this.checked)">
                </div>
            `
        })
        
        $('#taskList').html(html)
    }
    
    window.toggleTaskCompletion = function(taskId, completed) {
        $.ajax({
            url: `http://localhost:3003/tasks/${taskId}`,
            method: 'PATCH',
            contentType: 'application/json',
            data: JSON.stringify({ completed: completed }),
            success: function() {
                const filter = $('#sortFilter').val()
                loadTasks(filter)
            },
            error: function() {
                alert('Failed to update task')
                location.reload()
            }
        })
    }
})