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
 