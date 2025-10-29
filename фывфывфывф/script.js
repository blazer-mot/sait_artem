function changeBackground(color) {
    document.body.style.backgroundColor = color;
  }
  
  function showMessage() {
    const box = document.getElementById("messageBox");
    box.style.display = "block";
  
    setTimeout(() => {
      box.style.display = "none";
    }, 3000);
  }
  
  function toggleModal() {
    const modal = document.getElementById("modal");
    modal.style.display = modal.style.display === "block" ? "none" : "block";
  }
  

  window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target === modal) {
      modal.style.display = "none";
    }
  }
  