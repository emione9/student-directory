function StudentItem({ student, deleteStudent }) {
  return (
    <div className="student-card">
      <h2>{student.name}</h2>

      <p><strong>Date of Birth:</strong> {student.dob}</p>
      <p><strong>Sex:</strong> {student.sex}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Course:</strong> {student.course}</p>

      <button onClick={() => deleteStudent(student.id)}>
        Delete
      </button>
    </div>
  );
}

export default StudentItem;