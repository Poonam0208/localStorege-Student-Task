let cl = console.log



if(localStorage.getItem('stdArr')){
    stdArr = JSON.parse(localStorage.getItem('stdArr'))
}else{
    stdArr = []
}


const stdForm = document.getElementById('stdForm');
const controlfname = document.getElementById('fname')
const controllname = document.getElementById('lname');
const controlemail = document.getElementById('email');
const controlContact = document.getElementById('contact')
const stdAddBtn = document.getElementById('stdAddBtn');
const  stdUpdateBtn = document.getElementById('stdUpdateBtn');

function snackbar(msg, iconValue){
    Swal.fire ({
        title : msg,
        icon  : iconValue,
        timer : 3000,

    })
}

function CreateTable (arr){
    let result = ``;

    arr.forEach((ele, i) =>{
        result += `
                  <tr id ="${ele.stdId}">
                        <td>${i + 1}</td>
                        <td>${ele.fname} ${ele.lname}</td>
                        <td>${ele.email}</td>
                       <td>${ele.contact}</td>
                      <td class="text-center">
                         <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-success role-button"></i>
                       </td>
                      <td class="text-center">
                          <i onclick="onRemove(this)" class="fa-solid fa-trash-can fa-2x text-danger role-button"></i>
                       </td>  
                  </tr>
        `
    
    })
     const stdContainer = document.getElementById('stdContainer')
        stdContainer.innerHTML = result;
}
 CreateTable (stdArr);



 function onStdSubmit(eve){
    eve.preventDefault();

    let Std_OBJ={
        fname : controlfname.value,
        lname : controllname.value,
        email: controlemail.value,
        contact :controlContact.value,
        stdId : Date.now().toString()
    }
    stdForm.reset();

    stdArr.push(Std_OBJ);
    localStorage.setItem('stdArr', JSON.stringify(stdArr))

    let tr = document.createElement('tr');
    tr.id = Std_OBJ.stdId
    tr.innerHTML = `

                        <td>${stdArr.length}</td>
                        <td>${Std_OBJ.fname} ${Std_OBJ.lname}</td>
                        <td>${Std_OBJ.email}</td>
                        <td>${Std_OBJ.contact}</td>
                        <td class="text-center">
                         <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-success role-button"></i>
                        </td>
                        <td class="text-center">
                          <i onclick="onRemove(this)" class="fa-solid fa-trash-can fa-2x text-danger role-button"></i>
                        </td> 
    
    `
    stdContainer.append(tr)
    snackbar(`The Student With Id ${Std_OBJ.stdId} is Addedd Successfully !!!`, `success`)
 }


 function onRemove(ele){
    let REMOVE_ID = ele.closest('tr').id
    let getConfirm = confirm(`Are you sure , you want to remove  Student with id${REMOVE_ID}`);
    if(getConfirm){
        let getIndex = stdArr.findIndex(s => s.stdId === REMOVE_ID)
        let std = stdArr.splice(getIndex,1);
        localStorage.setItem('stdArr', JSON.stringify(stdArr))
        ele.closest('tr').remove();
      snackbar(`The Student With Id ${REMOVE_ID} is Remove  Successfully !!!`, `success`)
     
    }
 }


 function onEdit(ele){
    let EDIT_ID = ele.closest('tr').id
    localStorage.setItem('EDIT_ID', EDIT_ID)
    let EDIT_OBJ = stdArr.find(s => s.stdId === EDIT_ID)

    controlfname.value = EDIT_OBJ.fname;
    controllname.value = EDIT_OBJ.lname;
    controlemail.value = EDIT_OBJ.email;
    controlContact.value = EDIT_OBJ.contact;
    stdAddBtn.classList.add('d-none');
    stdUpdateBtn.classList.remove('d-none');

 }


 function onStdUpdated(){
     let UPDATED_ID = localStorage.getItem('EDIT_ID');

    let UPDATED_OBJ = {
        fname : controlfname.value,
        lname : controllname.value,
        email : controlemail.value,
        contact : controlContact.value,
        stdId : UPDATED_ID
    }

    let getIndex = stdArr.findIndex(s => s.stdId === UPDATED_ID);

    // update object in array
    stdArr[getIndex] = UPDATED_OBJ;

    // save to localStorage
    localStorage.setItem('stdArr', JSON.stringify(stdArr));

    // update UI row
    let tr = [...document.getElementById(UPDATED_ID).children];

    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`;
    tr[2].innerText = UPDATED_OBJ.email;
    tr[3].innerText = UPDATED_OBJ.contact;

    // reset form
    stdForm.reset();

    // button toggle
    stdAddBtn.classList.remove('d-none');
    stdUpdateBtn.classList.add('d-none');

    snackbar(`The Student With Id ${UPDATED_ID} is Updated Successfully !!!`, `success`);


 }



stdForm.addEventListener('submit', onStdSubmit)
stdUpdateBtn.addEventListener('click', onStdUpdated)





