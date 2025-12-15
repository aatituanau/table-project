import {useState} from "react";
import "../App.css";
import DataTable from "../components/DataTable.jsx";
import BasicButtons from "../components/buttonAdd.jsx";
import Search from "../components/Search.jsx";

function UserPages() {
  const [users, setUsers] = useState([
    {id: 1, firstName: "Alex", lastName: "Tituaña", age: 24},
    {id: 2, firstName: "Cersei", lastName: "Lannister", age: 42},
    {id: 3, firstName: "Jaime", lastName: "Lannister", age: 45},
    {id: 4, firstName: "Arya", lastName: "Stark", age: 16},
  ]);

  const [searchText, setSearchText] = useState("");
  const [selectId, setSelectId] = useState([]);

  const filteredUsers = users.filter((user) => {
    const text = searchText.toLowerCase();
    return (
      user.firstName.toLowerCase().includes(text) ||
      user.lastName.toLowerCase().includes(text)
    );
  });

  const addUser = (person) => {
    setUsers((prevUsers) => {
      const maxId = prevUsers.reduce(
        (max, user) => Math.max(max, Number(user.id) || 0),
        0
      );
      const newUser = {
        id: maxId + 1,
        ...person,
      };
      return [...prevUsers, newUser];
    });
  };

  const deleteUser = (selectedIds) => {
    const ids = Array.isArray(selectedIds) ? selectedIds : [];
    const idSet = new Set(ids.map((value) => String(value)));

    setUsers((prevUsers) =>
      prevUsers.filter((user) => !idSet.has(String(user.id)))
    );
  };

  return (
    <>
      <div>
        <h1>Tabla de consultas</h1>
      </div>
      <div>
        <Search onSearch={setSearchText} />
      </div>
      <br />
      <div>
        <DataTable rows={filteredUsers} onSelectionChange={setSelectId} />
      </div>
      <br />
      <BasicButtons onDelete={deleteUser} selectId={selectId} onAdd={addUser} />
    </>
  );
}

export default UserPages;
