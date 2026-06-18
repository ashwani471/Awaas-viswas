import { enqueueSnackbar } from "notistack";

export const Snackbar = (type, msg) => {
  if (
    type == "error" ||
    type == "warning" ||
    type == "info" ||
    type == "success"
  ) {
    enqueueSnackbar(msg, {
      variant: type,
      anchorOrigin: { vertical: "top", horizontal: "center" },
    });
    return;
  }
  enqueueSnackbar(msg, {
    variant: "default",
    anchorOrigin: { vertical: "top", horizontal: "center" },
  });
};
