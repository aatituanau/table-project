import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";

export default function Popup({open, onClose, onSubmit}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());

    const payload = {
      firstName: String(formJson.firstName ?? "").trim(),
      lastName: String(formJson.lastName ?? "").trim(),
      age: Number(formJson.age),
    };

    onSubmit?.(payload);
    onClose?.();
  };

  return (
    <Dialog open={Boolean(open)} onClose={onClose}>
      <DialogTitle>Agregar persona</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit} id="add-person-form">
          <TextField
            autoFocus
            required
            margin="dense"
            id="firstName"
            name="firstName"
            label="Nombre"
            type="text"
            fullWidth
            variant="standard"
          />
          <TextField
            required
            margin="dense"
            id="lastName"
            name="lastName"
            label="Apellido"
            type="text"
            fullWidth
            variant="standard"
          />
          <TextField
            required
            margin="dense"
            id="age"
            name="age"
            label="Edad"
            type="number"
            fullWidth
            variant="standard"
          />
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button type="submit" form="add-person-form">
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
