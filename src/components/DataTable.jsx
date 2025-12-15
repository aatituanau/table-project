import {DataGrid} from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";

const columns = [
  {field: "id", headerName: "ID", width: 80},
  {field: "firstName", headerName: "First name", width: 180},
  {field: "lastName", headerName: "Last name", width: 180},
  {
    field: "age",
    headerName: "Age",
    type: "number",
    width: 100,
  },
];

const paginationModel = {page: 0, pageSize: 5};

export default function DataTable({rows, onSelectionChange}) {
  return (
    <Paper sx={{height: 400, width: "100%"}}>
      <DataGrid
        rows={rows}
        columns={columns}
        initialState={{pagination: {paginationModel}}}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        onRowSelectionModelChange={(selectionModel) =>
          onSelectionChange(selectionModel)
        }
        sx={{border: 0}}
      />
    </Paper>
  );
}
