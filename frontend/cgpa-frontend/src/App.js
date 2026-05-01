import { useState } from "react";
import axios from "axios";
import "./App.css";

const gradeMap = {
  "O": 10,
  "A+": 9,
  "A": 8,
  "B+": 7,
  "B": 6,
  "C": 5,
  "U": 0
};

// 📚 Semester Data
const semesterData = {
  1: [
    { name: "Professional English", credit: 4 },
    { name: "Calculus", credit: 4 },
    { name: "Engineering Physics", credit: 3 },
    { name: "Engineering Chemistry", credit: 3 },
    { name: "Python Programming", credit: 3 },
    { name: "Tamil / Heritage", credit: 1 },
    { name: "Python Lab", credit: 2 },
    { name: "Physics & Chemistry Lab", credit: 2 }
  ],
  2: [
    { name: "Communicative English", credit: 2 },
    { name: "Probability & Statistics", credit: 4 },
    { name: "Quantum Physics", credit: 3 },
    { name: "Engineering Graphics", credit: 4 },
    { name: "Basic Electrical", credit: 3 },
    { name: "Programming in C", credit: 3 },
    { name: "Tamil", credit: 1 },
    { name: "Engineering Practices Lab", credit: 2 },
    { name: "C Lab", credit: 1.5 },
    { name: "Soft Skills Lab", credit: 1.5 }
  ],
  3: [
    { name: "Discrete Mathematics", credit: 4 },
    { name: "Digital Principles", credit: 4 },
    { name: "Software Engineering", credit: 3 },
    { name: "Data Structures", credit: 3 },
    { name: "OOP", credit: 3 },
    { name: "DS Lab", credit: 1.5 },
    { name: "OOP Lab", credit: 1.5 },
    { name: "Professional Dev", credit: 1 }
  ],
  4: [
    { name: "Theory of Computation", credit: 3 },
    { name: "DBMS", credit: 3 },
    { name: "Computer Networks", credit: 3 },
    { name: "DAA", credit: 3 },
    { name: "Operating Systems", credit: 3 },
    { name: "Environmental Science", credit: 2 },
    { name: "DBMS Lab", credit: 1.5 },
    { name: "OS Lab", credit: 1.5 },
    { name: "Networks Lab", credit: 1.5 }
  ],
  5: [
    { name: "Artificial Intelligence And Machine Learning", credit: 3 },
    { name: "Compiler Design", credit: 4 },
    { name: "OOAD", credit: 4 },
    { name: "Foundations Of Data Science", credit: 3 },
    { name: "Principles of Management", credit: 3 },
    { name: "Total Quality Management", credit: 3 },
    { name: "AI Lab", credit: 1.5 },
    { name: "Data Science Lab", credit: 1.5 }
  ],
  6: [
    { name: "Cyber Security", credit: 4 },
    { name: "IoT", credit: 4 },
    { name: "Open Elective I", credit: 3 },
    { name: "Open Elective II", credit: 3 },
    { name: "Open Elective III", credit: 3 },
    { name: "Engineering Economics", credit: 3 },
    { name: "HR Management", credit: 3 },
    { name: "Mini Project", credit: 1.5 }
  ],
  7: [
    { name: "Human Values and Ethics", credit: 2 },
    { name: "Elective Management", credit: 3 },
    { name: "Knowledge Management", credit: 3 },
    { name: "Industrial Management", credit: 3 },
    { name: "Open Elective IV", credit: 3 },
    { name: "Internship", credit: 2 }
  ],
  8: [
    { name: "Project Work/Internship", credit: 10 }
  ]
};

function App() {
  const [step, setStep] = useState(1);
  const [semester, setSemester] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [cgpa, setCgpa] = useState(null);
  const [hasArrear, setHasArrear] = useState(false); // ✅ FIXED

  const handleSemesterSelect = (sem) => {
    setSemester(sem);

    const data = semesterData[sem]?.map(sub => ({
      ...sub,
      grade: ""
    })) || [];

    setSubjects(data);
    setStep(2);
  };

  const handleGradeChange = (index, gradeLetter) => {
    const updated = [...subjects];
    updated[index].grade = gradeMap[gradeLetter] || 0;
    setSubjects(updated);
  };

  const goBackHome = () => {
    setStep(1);
    setSemester(null);
    setSubjects([]);
    setCgpa(null);
    setHasArrear(false); // reset
  };

  const calculateCGPA = async () => {
    try {
      const res = await axios.post("http://localhost:5000/calculate", {
        semester,
        subjects
      });

      setCgpa(res.data.cgpa);
      setHasArrear(res.data.hasArrear); // ✅ FIXED

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">

      {step === 1 && (
        <>
          <h1>🎓 Select Semester</h1>
          {[1,2,3,4,5,6,7,8].map(sem => (
            <button key={sem} onClick={() => handleSemesterSelect(sem)}>
              Semester {sem}
            </button>
          ))}
        </>
      )}

      {step === 2 && (
        <>
          <button className="back-btn" onClick={goBackHome}>
            ⬅ Back to Home
          </button>

          <h1>📘 Semester {semester}</h1>

          {subjects.map((sub, index) => (
            <div className="card" key={index}>
              <p>{sub.name} (Credits: {sub.credit})</p>

              <select onChange={(e) => handleGradeChange(index, e.target.value)}>
                <option value="">Select Grade</option>
                <option value="O">O</option>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B+">B+</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="U">U</option>
              </select>
            </div>
          ))}

          <button className="calculate" onClick={calculateCGPA}>
            Calculate CGPA
          </button>

          {cgpa !== null && (
            <h2 className="result">CGPA: {cgpa.toFixed(2)}</h2>
          )}

          {hasArrear && (
            <p className="arrear">⚠️ Arrear detected in one or more subjects</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;