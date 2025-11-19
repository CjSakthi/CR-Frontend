function showCourses() {
    fetch("http://localhost:8080/Course")
    .then((response) => response.json())
    .then((course) => {
        const dataTable = document.getElementById("Availabletable");
        dataTable.innerHTML = ""; // clear table before adding new rows

        course.forEach(Course => {
            var row = `<tr>
                    <td>${Course.courseid}</td>
                    <td>${Course.coursename}</td>           
                    <td>${Course.traineer}</td>
                    <td>${Course.duriationInWeeks}</td>
                </tr>`;
            dataTable.innerHTML += row;
        });
    });
}

function EnrolledCourses() {
    fetch("http://localhost:8080/Course/register")
    .then((response) => response.json())
    .then((students) => {
        const dataTable = document.getElementById("enrolledtable");
        

        students.forEach(students => {
            var row = `<tr>
                    <td>${students.name}</td>
                    <td>${students.email}</td>           
                    <td>${students.coursename}</td>
                </tr>`;
            dataTable.innerHTML += row;
        });
    });
}

