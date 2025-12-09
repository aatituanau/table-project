import {useState} from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import DataTable from "./components/table.jsx";
import CustomizedInputBase from "./components/search.jsx";

function App() {
  return (
    <>
      <div>
        <h1>Welcome to the Data Table App</h1>
      </div>
      <div>
        <DataTable />
      </div>
      <CustomizedInputBase />
    </>
  );
}

export default App;
