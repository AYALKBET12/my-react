import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    christianName: "",
    phone: "",
    sundayService: "",
    servedDepartment: "",
    desiredDepartment: "",
    rank: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.christianName || !formData.phone) {
      alert("እባክዎ ሁሉንም መረጃ በትክክል ያስገቡ");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    alert("በትክክል ተመዝግቧል!");
    navigate("/dashboard");
  };

  return (
    <div className="form-container">
      <h2>የተማሪ ምዝገባ</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="ሙሉ ስምዎን ያስገቡ"
          onChange={handleChange}
        />

        <input
          type="text"
          name="christianName"
          placeholder="የክርስትና ስም ያስገቡ"
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="ስልክ ቁጥር ያስገቡ"
          onChange={handleChange}
        />

        <select name="sundayService" onChange={handleChange}>
          <option value="">-- የሰንበት ትምህርት ቤት አገልግሎት --</option>
          <option value="ነበረኝ">ነበረኝ</option>
          <option value="አልነበረኝም">አልነበረኝም</option>
        </select>

        <select name="servedDepartment" onChange={handleChange}>
          <option value="">-- ያገለገሉበት ክፍል --</option>
          <option value="ትምህርት">ትምህርት ክፍል</option>
          <option value="መዝሙር">መዝሙር ክፍል</option>
          <option value="ጸሃፊነት">ጸሃፊነት ክፍል</option>
          <option value="ሌላ">ሌላ</option>
        </select>

        <select name="desiredDepartment" onChange={handleChange}>
          <option value="">-- መምረጫ ክፍል --</option>
          <option value="ትምህርት">ትምህርት ክፍል</option>
          <option value="መዝሙር">መዝሙር ክፍል</option>
          <option value="በጎ አድራጎት">በጎ አድራጎት</option>
        </select>

        <select name="rank" onChange={handleChange}>
          <option value="">-- የክህነት ማዕረግ --</option>
          <option value="ዲያቆን">ዲያቆን</option>
          <option value="ካህን">ካህን</option>
          <option value="ሌላ">ሌላ</option>
        </select>

        <button type="submit">ምዝገባ</button>
      </form>
    </div>
  );
}

export default Register;