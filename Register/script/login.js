function confirmLogout(event) {
  event.preventDefault(); // Prevent default navigation

  Swal.fire({
    title: "Are you sure?",
    text: "You are about to log out.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, logout",
    cancelButtonText: "No, stay here",
  }).then((result) => {
    if (result.isConfirmed) {
      // Optional: show a success message before redirect
      Swal.fire({
        title: "Logged out!",
        text: "You have been logged out successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      }).then(() => {
        window.location.href = "./../login/login.html"; // Redirect
      });
    }
  });
}
