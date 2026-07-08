import StudentItem from "./StudentItem";

function StudentList({ students, deleteStudent }) {

    if(students.length === 0){

        return <h3>No students registered.</h3>;

    }

    return(

        <div>

            {students.map(student => (

                <StudentItem
                    key={student.id}
                    student={student}
                    deleteStudent={deleteStudent}
                />

            ))}

        </div>

    );

}

export default StudentList;