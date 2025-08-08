const text = "Hi, I'm Krish Panchal ,";
const speed = 100;       
const eraseSpeed = 50;   
const delay = 2000;     
let index = 0;
let isDeleting = false;

function typeWriter() {
  const element = document.getElementById("typewriter");

  if (!isDeleting) {
    element.innerHTML = text.substring(0, index + 1);
    index++;
    if (index === text.length) {
      isDeleting = true;
      setTimeout(typeWriter, delay); 
      return;
    }
  } else {
    element.innerHTML = text.substring(0, index - 1);
    index--;
    if (index === 0) {
      isDeleting = false;
    }
  }

  setTimeout(typeWriter, isDeleting ? eraseSpeed : speed);
}

window.onload = typeWriter;

//button for resume down 
  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("Download-btn-2").addEventListener("click", function () {
      const a = document.createElement("a");
      a.href = "KRISH_PANCHAL_RESUME_2025.pdf";  
      a.download = "KRISH_PANCHAL_RESUME_2025.pdf";
      a.click();
    });
  });
   document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("Download-btn").addEventListener("click", function () {
      const a = document.createElement("a");
      a.href = "KRISH_PANCHAL_RESUME_2025.pdf";  
      a.download = "KRISH_PANCHAL_RESUME_2025.pdf";
      a.click();
    });
  });
 //form data
const form = document.querySelector(".contact-form-in");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    phone: document.getElementById("phone").value,
    message: document.getElementById("message").value
  };

  // Save to local storage
  Object.keys(formData).forEach(key => {
    localStorage.setItem(key, formData[key]);
  });

  // Send to Formspree using fetch
  fetch("https://formspree.io/f/mgvznpjl", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(formData)
  })
    .then(response => {
      if (response.ok) {
        alert("Form submitted successfully!");
        form.reset();
        Object.keys(formData).forEach(key => localStorage.removeItem(key));
      } else {
        alert("Failed to submit form. Please try again.");
      }
    })
    .catch(error => {
      console.error("Error:", error);
      alert("An error occurred.");
    });
});  