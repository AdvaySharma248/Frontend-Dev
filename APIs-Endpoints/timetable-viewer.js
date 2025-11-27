document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('daySelector').addEventListener('change', function() {
        const selectedDay = this.value
        if (selectedDay) {
            loadTimetable(selectedDay)
        } else {
            document.getElementById('timetable').innerHTML = '<div class="no-classes">Please select a day to view timetable</div>'
        }
    })
    
    function loadTimetable(day) {
        fetch(`http://localhost:3005/timetable?day=${day}`)
            .then(response => response.json())
            .then(classes => {
                displayTimetable(classes)
            })
            .catch(() => {
                document.getElementById('timetable').innerHTML = '<div class="no-classes">Error loading timetable</div>'
            })
    }
    
    function displayTimetable(classes) {
        if (classes.length === 0) {
            document.getElementById('timetable').innerHTML = '<div class="no-classes">No classes today</div>'
            return
        }
        
        let html = ''
        classes.forEach(classItem => {
            html += `
                <div class="class-item">
                    <div class="class-subject">${classItem.subject}</div>
                    <div class="class-faculty">Faculty: ${classItem.faculty}</div>
                    <div class="class-time">Time: ${classItem.time}</div>
                </div>
            `
        })
        
        document.getElementById('timetable').innerHTML = html
    }
})