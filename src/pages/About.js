// pages/About.js
function About() {
  return (
    <div className="card p-4 mb-4">
      <h2 id="enthusiasm-heading-about" className="p-2">
        This is the About Page
      </h2>

      <p id="enthusiasm-text-about">
        Click the button to see my enthusiasm!
      </p>

      <button
        className="btn btn-primary"
        onClick={() => {
          document.getElementById("enthusiasm-text-about").innerHTML =
            "Hello from React! I love this page!";
          document.getElementById("enthusiasm-heading-about").style.background =
            "lightblue";
        }}
      >
        Show Enthusiasm
      </button>
    </div>
  );
}

export default About;
