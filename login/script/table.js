async function loadUsers() {
  try {
    const response = await fetch(
      "http://localhost/Project/login/php/BackEnd.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "getUsers" }),
      }
    );

    const result = await response.json();

    if (result.success) {
      const tableBody = document.getElementById("loginTable");
      tableBody.innerHTML = "";

      result.users.forEach((user) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.Email}</td>
            <td>${user.Password}</td>
            <td>${user.Role}</td>
          `;
        tableBody.appendChild(row);
      });
    } else {
      alert("Failed to fetch user data.");
    }
  } catch (error) {
    console.error("Error loading users:", error);
    alert("Error loading users: " + error.message);
  }
}
