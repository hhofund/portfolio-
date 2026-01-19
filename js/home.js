const statusText = document.getElementById("status-text");

statusText.addEventListener("click", function() {
  if (statusText.textContent === "Coding · Music") {
    statusText.textContent = "Sleeping · Dreaming";
  } else {
    statusText.textContent = "Coding · Music";
  }
});