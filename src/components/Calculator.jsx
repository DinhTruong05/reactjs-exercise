import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = (operator) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult("⚠️ Vui lòng nhập số hợp lệ");
      return;
    }

    let res = 0;
    switch (operator) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "x":
        res = a * b;
        break;
      case "/":
        res = b !== 0 ? a / b : "⚠️ Không thể chia cho 0";
        break;
      default:
        res = "Phép toán không hợp lệ";
    }
    setResult(res);
  };

  const handleReset = () => {
    setNum1("");
    setNum2("");
    setResult(null);
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="p-4 border rounded shadow text-center bg-white" style={{ width: "350px" }}>
        <h3 className="mb-4 text-primary"> Máy tính React</h3>

        <input
          type="text"
          placeholder="Nhập số thứ nhất"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className="form-control mb-2 text-center"
        />
        <input
          type="text"
          placeholder="Nhập số thứ hai"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className="form-control mb-3 text-center"
        />

        <div className="mb-3">
          <button className="btn btn-primary m-1" onClick={() => handleCalculate("+")}>+</button>
          <button className="btn btn-success m-1" onClick={() => handleCalculate("-")}>-</button>
          <button className="btn btn-warning m-1" onClick={() => handleCalculate("x")}>×</button>
          <button className="btn btn-danger m-1" onClick={() => handleCalculate("/")}>÷</button>
        </div>

        <button className="btn btn-secondary mb-3" onClick={handleReset}>
          Xóa
        </button>

        <h5>Kết quả: {result !== null ? result : "--"}</h5>
      </div>
    </div>
  );
}

export default Calculator;
