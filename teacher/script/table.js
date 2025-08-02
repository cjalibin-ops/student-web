document.addEventListener("DOMContentLoaded", function () {
  fetch("http://localhost/Project/teacher/php/table.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ action: "load" }),
  })
    .then((response) => response.json())
    .then((data) => {
      const tableBody = document.querySelector("#teacherTable tbody");
      if (!tableBody) {
        console.error("Table body not found");
        return;
      }
      tableBody.innerHTML = "";

      // Sort by TeacherID in ascending order
      data.sort((a, b) => a.TeacherID - b.TeacherID);

      data.forEach((record) => {
        const row = document.createElement("tr");

        // TeacherID (clickable)
        const idCell = document.createElement("td");
        idCell.innerHTML = `<a href="#" class="teacher-id-link">${record.TeacherID}</a>`;
        row.appendChild(idCell);

        // LastName
        const LastNameCell = document.createElement("td");
        LastNameCell.textContent = record.LastName;
        row.appendChild(LastNameCell);

        // FirstName
        const FirstNameCell = document.createElement("td");
        FirstNameCell.textContent = record.FirstName;
        row.appendChild(FirstNameCell);

        // Append row
        tableBody.appendChild(row);

        // Click event for TeacherID
        const idLink = idCell.querySelector(".teacher-id-link");
        idLink.addEventListener("click", function (e) {
          e.preventDefault();
          console.log("Teacher ID clicked:", record.TeacherID);
          showSubjectPopup(record);
        });
      });
    })
    .catch((error) => {
      console.error("Error loading data:", error);
      Swal.fire("Error", "Could not load data", "error");
    });
});

function showSubjectPopup(record) {
  const content = `
    <strong>Teacher Info:</strong><br>
    TeacherID : ${record.TeacherID}<Br>
    Name: ${record.FirstName} ${record.MiddleName} ${record.LastName}<br>
    Contact: ${record.ContactNumber}<br>
    MasterDegree: ${record.MasterDegree}<br><br>

    <strong>Subject Info:</strong><br>
    ID: ${record.SubjectID}<br>
    Subject: ${record.Subject}<br>
    Description: ${record.Description}<br><br>

    <strong>Student Info:</strong><br>
    StudentID: ${record.StudentID}<br>
    Student_LRN: ${record.Student_LRN}<br>
    Name: ${record.StudentFirstName} ${record.StudentMiddleName} ${record.StudentLastName}<br>
    Sex: ${record.Sex}<br>
    Birthplace: ${record.Birth_Place}<br>
    Birthday: ${record.StudentBirthday}<br>
    Age: ${record.StudentAge}<br>
    Address: ${record.Address}<br>
    Section: ${record.Section}<br>
    Strand: ${record.Strand}<br><br>

    <strong>Guardian Info:</strong><br>
    GuardianID: ${record.GuardianID}<br>
    FullName: ${record.GuardianName}<br>
    Relationship: ${record.Relationship}<br>
    Contact: ${record.GuardianContact}<br>
    Birthday: ${record.GuardianBirthday}<br>
    Age: ${record.GuardianAge}
  `;

  Swal.fire({
    title: "Teacher Details",
    html: content,
    icon: "info",
    confirmButtonText: "Close",
  });
}
