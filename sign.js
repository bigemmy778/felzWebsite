const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const myForm = document.getElementById('myform');
const password = document.getElementById('password');
const submitButton = document.getElementById('submit-btn');
const name_error = document.getElementById('name_error');
const email_error = document.getElementById('email_error');
const password_error = document.getElementById('password_error');

console.log(emailInput);


myForm.addEventListener('submit', (e)=>{
    
    const email_check = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if(nameInput.value === ''|| nameInput.value == null){
    e.preventDefault();
    name_error.innerHTML='Name is required';
    name_error.style.color= 'red';
  }else{
    name_error.innerHTML='';
  }

  if(!emailInput.value.match(email_check)){
    e.preventDefault();
    email_error.innerHTML='Email is invalid';
    email_error.style.color='red';
  }else{
    email_error.innerHTML='';
  }


  if( password.value === ""){
    e.preventDefault();
    password_error.innerHTML='Password required';
    password_error.style.color='red';
  }
  else if(password.value === 'password'){
    e.preventDefault();
    password_error.innerHTML='Password cannot be password';
    password_error.style.color='red'; 
  }
  else if(password.value.length <=5){
    e.preventDefault();
    password_error.innerHTML='Password cannot be less than 8 characters';
    password_error.style.color='red'; 
  }
  else{
    password_error.innerHTML='';
  }

});