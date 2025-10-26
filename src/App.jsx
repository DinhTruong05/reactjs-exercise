import React from "react";
import Alert from "./components/Alert";
import Calculator from "./components/Calculator";
import StudentInfo from "./components/StudentInfo";

function App() {
   const students = [
        { id: 1, name: "Nguyễn Văn A", age: 20, address: "Hà Nội" },
        { id: 2, name: "Trần Thị B", age: 22, address: "Hồ Chí Minh" },
        { id: 3, name: "Lê Văn C", age: 21, address: "Đà Nẵng" },
      ];
  return (
    <>
    <div className="container-fluid mt-3">
      <Alert text="Cảnh báo! Tài nguyên bạn vừa truy cập không tồn tại." />
    </div>
    <div className="container-fluid mt-3">
      <Calculator />
    </div>
    <div className="container-fluid mt-3">   
      <StudentInfo students={students} />     
    </div>

    </>
    
  );

}

export default App;
