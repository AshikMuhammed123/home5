// pages/Home.js
function Home() {
  return (
    <div className="card p-4 mb-4">
      <h2 id="enthusiasm-heading-home" className="p-2">
        This is the Home Page
      </h2>

      <p id="enthusiasm-text-home">
        Click the button to see my enthusiasm!
      </p>

      <button
        className="btn btn-primary"
        onClick={() => {
          document.getElementById("enthusiasm-text-home").innerHTML =
            "Hello from React! I love this page!";
          document.getElementById("enthusiasm-heading-home").style.background =
            "lightblue";
        }}
      >
        Show Enthusiasm
      </button>
    </div>
  );
}

export default Home;
