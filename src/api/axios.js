import axios from "axios";

const getEmployees = async () => {
  const res = await axios.get("http://localhost:5000/api/employees");
  console.log(res.data);
};