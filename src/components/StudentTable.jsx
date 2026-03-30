import { useSelector, useDispatch } from "react-redux";
import { deleteStudent } from "../redux/studentSlice";
import { useState } from "react";

export default function StudentTable({ setEditData }) {
  const students = useSelector((state) => state.student.students);
  const dispatch = useDispatch();

  const [keyword, setKeyword] = useState("");

  // 🔥 FILTER
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="container mt-3">
      {/* SEARCH */}
      <input
        className="form-control mb-3"
        placeholder="Tìm kiếm theo tên..."
        onChange={(e) => setKeyword(e.target.value)}
      />

      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>SĐT</th>
            <th>Email</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.phone}</td>
              <td>{s.email}</td>
              <td>
                <button
                  className="btn btn-warning me-2"
                  onClick={() => setEditData(s)}
                >
                  Sửa
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => dispatch(deleteStudent(s.id))}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}