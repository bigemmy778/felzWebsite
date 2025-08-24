function toggleMenu () {
    const menu = document.querySelector('.menu-links');
    const hamburger = document.querySelector('.hamburger-icon');

    menu.classList.toggle('open');
    hamburger.classList.toggle('open');
}

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('Email');
const message = document.getElementById('message');
const submitBtn = document.querySelector('submit-btn');
const myForm = document.getElementById('myForm');
const error = document.querySelector('error');
const name_error = document.getElementById('name_error');
const email_error = document.getElementById('email_error');
const message_error = document.getElementById('message_error');


console.log(message);;


myForm.addEventListener('submit',(e)=> {

  const emailCheck = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (nameInput.value === '' || nameInput.value == null){
    e.preventDefault()
    name_error.innerHTML = 'Please Enter Name';
    name_error.style.color = 'red';
    nameInput.style.border ='solid red 1px'
  }else{
    name_error.innerHTML = '';
    name_error.style.color = '';
    nameInput.style.border ='';
  }

  if(!emailInput.value.match(emailCheck)){
    e.preventDefault();
    emailInput.style.border ='solid red 1px';
    email_error.innerHTML = 'Please enter a valid email address';
    email_error.style.color = 'red';
  }else{
    emailInput.style.border ='';
    email_error.innerHTML = '';
    email_error.style.color = '';
  } 


  if (message.value === '' || message.value == null){
      e.preventDefault();
      message.style.border ='solid red 1px';
  }else{
    message.style.border ='';
  }



});



