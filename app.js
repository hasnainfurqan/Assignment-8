let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

showStudents();

document.getElementById("saveBtn").addEventListener("click",saveStudent);

function saveStudent(){

    let name=document.getElementById("name").value.trim();
    let age=document.getElementById("age").value.trim();
    let course=document.getElementById("course").value.trim();

    if(name==""||age==""||course==""){
        alert("Please fill all fields.");
        return;
    }

    let student={
        name:name,
        age:age,
        course:course
    };

    if(editIndex==-1){
        students.push(student);
    }
    else{
        students[editIndex]=student;
        editIndex=-1;
        document.getElementById("saveBtn").innerHTML="Add Student";
    }

    localStorage.setItem("students",JSON.stringify(students));

    document.getElementById("name").value="";
    document.getElementById("age").value="";
    document.getElementById("course").value="";

    showStudents();
}

function showStudents(){

    let list=document.getElementById("studentList");

    list.innerHTML="";

    for(let i=0;i<students.length;i++){

        list.innerHTML+=`
        <tr>
            <td>${students[i].name}</td>
            <td>${students[i].age}</td>
            <td>${students[i].course}</td>
            <td>
                <button class="editBtn" onclick="editStudent(${i})">Edit</button>
                <button class="deleteBtn" onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>
        `;
    }
}

function editStudent(index){

    document.getElementById("name").value=students[index].name;
    document.getElementById("age").value=students[index].age;
    document.getElementById("course").value=students[index].course;

    editIndex=index;

    document.getElementById("saveBtn").innerHTML="Update Student";
}

function deleteStudent(index){

    let check=confirm("Are you sure you want to delete this student?");

    if(check){

        students.splice(index,1);

        localStorage.setItem("students",JSON.stringify(students));

        showStudents();
    }
}