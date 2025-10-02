function submitForm() {
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;
  let response = document.getElementById("response");

  if (!email || !message) {
    response.textContent = "Please fill in both fields.";
  } else {
    response.textContent = "Message sent! Please wait 1-2 business day to receive a reply.";
    document.getElementById("contactForm").reset();
  }
}
