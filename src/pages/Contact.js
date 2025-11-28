// pages/Contact.js
function Contact() {
  return (
    <div className="card p-4 mb-4">
      <h2 id="enthusiasm-heading-contact" className="p-2">
        This is the Contact Page
      </h2>

      <p id="enthusiasm-text-contact">
        Click the button to see my enthusiasm!
      </p>

      <button
        className="btn btn-primary"
        onClick={() => {
          document.getElementById("enthusiasm-text-contact").innerHTML =
            "Hello from React! I love this page!";
          document.getElementById("enthusiasm-heading-contact").style.background =
            "lightblue";
        }}
      >
        Show Enthusiasm
      </button>
    </div>
  );
}

export default Contact;
