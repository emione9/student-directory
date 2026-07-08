import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {

  const [students, setStudents] = useState([]);

  function addStudent(student){

    setStudents([...students, student]);

  }

  function deleteStudent(id){

    const updatedStudents = students.filter(student => student.id !== id);

    setStudents(updatedStudents);

  }

  return (

    <div className="container">

      <h1>Student Directory</h1>

      <StudentForm addStudent={addStudent} />

      <h2 style={{textAlign:"center"}}>
        Total Registered Students: {students.length}
      </h2>

      <StudentList
        students={students}
        deleteStudent={deleteStudent}
      />

    </div>

  );

}

export default App;