// Retrieve courses from localStorage or initialize
let courses = JSON.parse(localStorage.getItem("courses")) || [];
let selectedCourses = [];

// Admin form
const adminForm = document.getElementById("admin-form");
const courseNameInput = document.getElementById("course-name");
const courseDaySelect = document.getElementById("course-day");
const courseTimeSelect = document.getElementById("course-time");

// Course list div
const courseListDiv = document.getElementById("course-list");

// Add course via Admin
adminForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = courseNameInput.value.trim();
    const day = courseDaySelect.value;
    const time = courseTimeSelect.value;

    if(name && day && time){
        const newCourse = {
            id: Date.now(),
            name: name,
            day: day,
            time: time
        };
        courses.push(newCourse);
        localStorage.setItem("courses", JSON.stringify(courses));
        courseNameInput.value = "";
        courseDaySelect.value = "";
        courseTimeSelect.value = "";
        renderCourseList();
        alert("Course added successfully!");
    }
});

// Render Course List for Student
function renderCourseList() {
    courseListDiv.innerHTML = "";
    courses.forEach(course => {
        const div = document.createElement("div");
        div.classList.add("course-item");
        div.innerHTML = `
            <span>${course.name} (${course.day} ${course.time})</span>
            <button onclick="addCourse(${course.id})">Add</button>
        `;
        courseListDiv.appendChild(div);
    });
}

// Add course to student's schedule
function addCourse(id) {
    const course = courses.find(c => c.id === id);

    // Conflict check
    for (let c of selectedCourses) {
        if(c.day === course.day && c.time === course.time){
            alert(`Schedule conflict with ${c.name}`);
            return;
        }
    }

    selectedCourses.push(course);
    renderSchedule();
}

// Render Weekly Schedule
function renderSchedule() {
    const scheduleBody = document.getElementById("schedule-body");
    const times = ["9:00-10:00", "10:00-11:00", "11:00-12:00"];
    const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

    scheduleBody.innerHTML = "";

    times.forEach(time => {
        const tr = document.createElement("tr");
        const timeTd = document.createElement("td");
        timeTd.textContent = time;
        tr.appendChild(timeTd);

        days.forEach(day => {
            const td = document.createElement("td");
            const course = selectedCourses.find(c => c.day === day && c.time === time);
            if(course){
                td.textContent = course.name;
                td.classList.add("course");
            }
            tr.appendChild(td);
        });

        scheduleBody.appendChild(tr);
    });
}

// Initial render
renderCourseList();
renderSchedule();
