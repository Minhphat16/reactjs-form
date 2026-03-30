import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [editData, setEditData] = useState(null);

  return (
    <>
      <StudentForm editData={editData} setEditData={setEditData} />
      <StudentTable setEditData={setEditData} />
    </>
  );
}

export default App;