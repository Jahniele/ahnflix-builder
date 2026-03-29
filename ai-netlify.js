// ai-netlify.cjs
function generateFromInput(name, instructions, options = {}) {
  const movies = options.movies || ["Movie 1", "Movie 2", "Movie 3"];
  const images = options.images || [
    "https://picsum.photos/300/200?1",
    "https://picsum.photos/300/200?2",
    "https://picsum.photos/300/200?3"
  ];

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${name}</title>
<style>
body{margin:0;font-family:Arial;background:#000;color:white;}
.nav{display:flex;justify-content:space-between;padding:20px;background:#111;}
.nav h2{margin:0;}
.nav button{padding:10px 20px;background:red;color:white;border:none;border-radius:8px;cursor:pointer;}
.hero{text-align:center;padding:100px 20px;background:linear-gradient(to right,#000,#222);}
.section{padding:40px;text-align:center;}
.card{background:#1c1c1c;padding:15px;border-radius:10px;width:200px;text-align:center;display:inline-block;margin:10px;cursor:pointer;transition:0.3s;}
.card:hover{transform:scale(1.1);}
button{padding:10px 20px;background:red;border:none;color:white;border-radius:8px;cursor:pointer;margin:5px;}
.gallery img{width:250px;height:150px;object-fit:cover;margin:10px;border-radius:10px;transition:0.3s;}
.gallery img:hover{transform:scale(1.1);}
footer{padding:20px;background:#111;}
input, textarea{width:80%;padding:12px;margin:10px 0;border-radius:8px;border:none;}
</style>
</head>
<body>

<div class="nav">
  <h2>🔥 ${name}</h2>
  <button onclick="addMovie()">Add Movie</button>
</div>

<div class="hero">
  <h1>${instructions || "Welcome to your AI-built site!"}</h1>
  <p>🔥 Fully generated automatically</p>
</div>

<section class="section movies">
  <h2>Movies</h2>
  ${movies.map(m => `<div class="card">${m}</div>`).join("")}
</section>

<section class="section gallery">
  <h2>Gallery</h2>
  ${images.map(i => `<img src="${i}">`).join("")}
</section>

<section class="section contact">
  <h2>Contact</h2>
  <form onsubmit="alert('Message sent!');return false;">
    <input type="text" placeholder="Your Name" required><br>
    <input type="email" placeholder="Email" required><br>
    <textarea placeholder="Message"></textarea><br>
    <button type="submit">Send</button>
  </form>
</section>

<footer>
  <p>© 2026 ${name}</p>
</footer>

<script>
function addMovie(){
  const moviesSection = document.querySelector(".movies");
  const div = document.createElement("div");
  div.className = "card";
  div.innerText = "🎬 New Movie";
  moviesSection.appendChild(div);
}
</script>

</body>
</html>
`;

  return { html };
}

module.exports = { generateFromInput };