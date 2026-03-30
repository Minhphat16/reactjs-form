import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addStudent, updateStudent } from "../redux/studentSlice";

export default function StudentForm({ editData, setEditData }) {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    id: "",
    name: "",
    phone: "",
    email: "",
  });

  // 🔄 Lifecycle (auto fill khi bấm sửa)
  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (editData) {
      dispatch(updateStudent(form));
      setEditData(null);
    } else {
      dispatch(addStudent(form));
    }

    setForm({
      id: "",
      name: "",
      phone: "",
      email: "",
    });
  };

  return (
    <div className="container mt-4">
      <div className="card">
        <div className="card-header bg-dark text-white">
          Thông tin sinh viên
        </div>

        <div className="card-body">
          <div className="row mb-3">
            <div className="col">
              <label>Mã SV</label>
              <input
                className="form-control"
                name="id"
                value={form.id}
                onChange={handleChange}
              />
            </div>

            <div className="col">
              <label>Họ tên</label>
              <input
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col">
              <label>SĐT</label>
              <input
                className="form-control"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="col">
              <label>Email</label>
              <input
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <button className="btn btn-success" onClick={handleSubmit}>
            {editData ? "Cập nhật" : "Thêm sinh viên"}
          </button>
        </div>
      </div>
    </div>
  );
}