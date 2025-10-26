import React from "react";
import PropTypes from "prop-types";

function StudentInfo({ students }) {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">Danh sách sinh viên</h2>

      {students.length === 0 ? (
        <p className="text-center text-muted">Chưa có sinh viên nào.</p>
      ) : (
        <table className="table table-bordered table-striped text-center">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Họ và tên</th>
              <th>Tuổi</th>
              <th>Địa chỉ</th>
            </tr>
          </thead>
          <tbody>
            {students.map((sv) => (
              <tr key={sv.id}>
                <td>{sv.id}</td>
                <td>{sv.name}</td>
                <td>{sv.age}</td>
                <td>{sv.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

StudentInfo.propTypes = {
  students: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      age: PropTypes.number.isRequired,
      address: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default StudentInfo;
