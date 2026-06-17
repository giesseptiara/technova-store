import Swal from "sweetalert2";

export const confirmDelete = async (
  title = "Delete Item"
) => {
  const result =
    await Swal.fire({
      title,
      text: "This action cannot be undone.",
      icon: "warning",

      showCancelButton: true,

      confirmButtonText:
        "Delete",

      cancelButtonText:
        "Cancel",

      confirmButtonColor:
        "#ef4444",

      cancelButtonColor:
        "#64748b",

      reverseButtons: true,
    });

  return result.isConfirmed;
};

export const successAlert = (
  message
) => {
  return Swal.fire({
    icon: "success",
    title: message,

    timer: 1500,

    showConfirmButton:
      false,
  });
};

export const errorAlert = (
  message
) => {
  return Swal.fire({
    icon: "error",
    title: "Error",
    text: message,
  });
};