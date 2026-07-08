import { useState } from "react";

function StudentForm({ addStudent }) {

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [sex, setSex] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (
      name === "" ||
      dob === "" ||
      sex === "" ||
      email === "" ||
      course === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      dob,
      sex,
      email,
      course,
    };

    addStudent(newStudent);

    setName("");
    setDob("");
    setSex("");
    setEmail("");
    setCourse("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <label>Name</label>
      <input
        type="text"
        placeholder="Enter student's name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Date of Birth</label>
      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
      />

      <label>Sex</label>
      <select
        value={sex}
        onChange={(e) => setSex(e.target.value)}
      >
        <option value="">Select Sex</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <label>Email</label>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label>Course</label>
      <select
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      >
        <option value="">Select Course</option>
        <option value="BSIT">BSIT</option>
        <option value="BSCS">BSCS</option>
      </select>

      <br />

      <button type="submit">Add Student</button>

    </form>
  );
}

export default StudentForm;