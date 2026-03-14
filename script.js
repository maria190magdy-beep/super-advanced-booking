// Dark/Light Mode
const toggleMode = document.getElementById('toggleMode');
toggleMode.addEventListener('click', ()=>{
  document.body.classList.toggle('dark-mode');
  toggleMode.innerHTML = document.body.classList.contains('dark-mode') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// Steps
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const stepProgress = document.getElementById('stepProgress');

document.getElementById('next1').addEventListener('click', ()=>{
  if(document.getElementById('name').value && document.getElementById('email').value){
    step1.classList.add('d-none');
    step2.classList.remove('d-none');
    stepProgress.style.width='66%';
  } else alert('Please fill all fields');
});

document.getElementById('prev2').addEventListener('click', ()=>{
  step2.classList.add('d-none');
  step1.classList.remove('d-none');
  stepProgress.style.width='33%';
});

document.getElementById('next2').addEventListener('click', ()=>{
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  if(service && date && time){
    // Fill confirmation
    const confirmList = document.getElementById('confirmList');
    confirmList.innerHTML = `
      <li class="list-group-item"><strong>Name:</strong> ${document.getElementById('name').value}</li>
      <li class="list-group-item"><strong>Email:</strong> ${document.getElementById('email').value}</li>
      <li class="list-group-item"><strong>Service:</strong> ${service}</li>
      <li class="list-group-item"><strong>Date:</strong> ${date}</li>
      <li class="list-group-item"><strong>Time:</strong> ${time}</li>
    `;
    step2.classList.add('d-none');
    step3.classList.remove('d-none');
    stepProgress.style.width='100%';
  } else alert('Please fill all fields');
});

document.getElementById('prev3').addEventListener('click', ()=>{
  step3.classList.add('d-none');
  step2.classList.remove('d-none');
  stepProgress.style.width='66%';
});

// Confirm Booking
document.getElementById('confirmBtn').addEventListener('click', ()=>{
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Service:</strong> ${service}</p>
    <p><strong>Date:</strong> ${date}</p>
    <p><strong>Time:</strong> ${time}</p>
  `;

  const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));
  confirmModal.show();

  // Reset all
  step3.classList.add('d-none');
  step1.classList.remove('d-none');
  stepProgress.style.width='33%';
  document.getElementById('bookingForm').reset();
});