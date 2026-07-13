import axios from "axios";

export const generateQuiz = async (data) => {
  const res = await axios.post(
    "http://localhost:5000/api/generateQuiz",
    data
  );

  return res.data;
};