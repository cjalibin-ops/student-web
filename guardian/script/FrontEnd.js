const backendUrl = "http://localhost/Project/guardian/php/BackEnd.php";

// Load guardians on page load
window.onload = loadGuardians;

document
  .getElementById("guar_birthday")
  .addEventListener("change", function () {
    const birthDate = new Date(this.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    document.getElementById("guar_age").value = age;
  });

// Add new guardian
function addGuardian() {
  const guardianData = {
    action: "insert",
    guardianID: document.getElementById("guardianID").value,
    fullName: document.getElementById("guar_fullName").value,
    relationship: document.getElementById("guar_relationship").value,
    address: document.getElementById("guar_address").value,
    contactNumber: document.getElementById("guar_contactnum").value,
    birthday: document.getElementById("guar_birthday").value,
    age: document.getElementById("guar_age").value,
  };

  axios
    .post(backendUrl, guardianData)
    .then((response) => {
      Swal.fire("Success", "Guardian added successfully!", "success");
      loadGuardians();
      clearGuardianPopupForm();
      closePopup();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to add guardian!", "error");
    });
}

// Update guardian
function updateGuardian() {
  const guardianID = document.getElementById("GuardianID").value;

  if (!guardianID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select a table!",
    });
    return;
  }

  const guardianData = {
    action: "update",
    guardianID: document.getElementById("GuardianID").value,
    fullName: document.getElementById("Guar_FullName").value,
    relationship: document.getElementById("Guar_Relationship").value,
    address: document.getElementById("Guar_Address").value,
    contactNumber: document.getElementById("Guar_Contactnum").value,
    birthday: document.getElementById("Guar_Birthday").value,
    age: document.getElementById("Guar_Age").value,
  };

  axios
    .post(backendUrl, guardianData)
    .then((response) => {
      Swal.fire("Updated", "Guardian info updated successfully!", "success");
      loadGuardians();
      clearGuardianMainForm();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to update guardian!", "error");
    });
}

// Delete guardian
function deleteGuardian() {
  const guardianID = document.getElementById("GuardianID").value;

  if (!guardianID) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "You need to select a the table!",
    });
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: "This guardian record will be deleted permanently.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      axios
        .post(backendUrl, {
          action: "delete",
          guardianID: guardianID,
        })
        .then((response) => {
          Swal.fire("Deleted!", "Guardian has been deleted.", "success");
          loadGuardians();
          clearGuardianMainForm();
        })
        .catch((error) => {
          console.error(error);
          Swal.fire("Error", "Failed to delete guardian!", "error");
        });
    }
  });
}

// Load guardians into table
function loadGuardians() {
  axios
    .post(backendUrl, { action: "load" })
    .then((response) => {
      const tbody = document.getElementById("Guardian_Infomation");
      tbody.innerHTML = "";

      response.data.forEach((guardian) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${guardian.GuardianID}</td>
          <td>${guardian.FullName}</td>
          <td>${guardian.Relationship}</td>
          <td>${guardian.Address}</td>
          <td>${guardian.ContactNumber}</td>
          <td>${guardian.Birthday.split(" ")[0]}</td>
          <td>${guardian.Age}</td>
        `;

        row.addEventListener("click", () => {
          document.getElementById("GuardianID").value = guardian.GuardianID;
          document.getElementById("Guar_FullName").value = guardian.FullName;
          document.getElementById("Guar_Relationship").value =
            guardian.Relationship;
          document.getElementById("Guar_Address").value = guardian.Address;
          document.getElementById("Guar_Contactnum").value =
            guardian.ContactNumber;
          document.getElementById("Guar_Birthday").value =
            guardian.Birthday.split(" ")[0];
          document.getElementById("Guar_Age").value = guardian.Age;
        });

        tbody.appendChild(row);
      });

      clearGuardianMainForm();
      closePopup();
    })
    .catch((error) => {
      console.error(error);
      Swal.fire("Error", "Failed to load guardians!", "error");
    });
}

// Clear inputs in popup form
function clearGuardianPopupForm() {
  document.getElementById("guardianID").value = "";
  document.getElementById("guar_fullName").value = "";
  document.getElementById("guar_relationship").value = "";
  document.getElementById("guar_address").value = "";
  document.getElementById("guar_contactnum").value = "";
  document.getElementById("guar_birthday").value = "";
  document.getElementById("guar_age").value = "";
}

// Clear inputs in main form
function clearGuardianMainForm() {
  document.getElementById("GuardianID").value = "";
  document.getElementById("Guar_FullName").value = "";
  document.getElementById("Guar_Relationship").value = "";
  document.getElementById("Guar_Address").value = "";
  document.getElementById("Guar_Contactnum").value = "";
  document.getElementById("Guar_Birthday").value = "";
  document.getElementById("Guar_Age").value = "";
}
