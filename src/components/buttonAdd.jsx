import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import * as React from "react";
import Popup from "./popup.jsx";

export default function BasicButtons({onDelete, selectId, onAdd}) {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (person) => {
    console.log(person);
    onAdd(person);
  };

  const handleDelete = () => {
    onDelete(selectId);
  };

  return (
    <>
      <Popup open={open} onClose={handleClose} onSubmit={handleSubmit} />

      <Stack spacing={4} direction="row">
        <Button variant="contained" onClick={handleClickOpen}>
          Add
        </Button>
        <Button variant="outlined" color="error" onClick={handleDelete}>
          Delete
        </Button>
      </Stack>
    </>
  );
}
