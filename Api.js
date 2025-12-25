// set Python path
process.env.PYTHON = "python"; // or "py" if python doesn't work

// Add Java and MinGW to PATH for this process
process.env.PATH = `C:\\Program Files\\Java\\jdk-25\\bin;C:\\MinGW\\bin;${process.env.PATH}`;

const express = require("express");
const app = express();
const path = require("path");
const compiler = require("compilex");

// Initialize compilerx
compiler.init({ stats: true });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (CodeMirror)
app.use(
  "/codemirror-5.65.20",
  express.static(path.join(__dirname, "codemirror-5.65.20"))
);

// Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});




// ================= COMPILE ROUTE =================
app.post("/compile", (req, res) => {
  const { code, input, lang } = req.body;

  console.log("Request body:", req.body); // Debug

  try {
    // ---------- C++ ----------
    if (lang === "Cpp") {
      const envData = { OS: "windows", cmd: "g++", options: { timeout: 10000 } };

      if (!input || input.trim() === "") {
        compiler.compileCPP(envData, code, data => {
          if (data.error) {
            res.send({ output: data.error });
          } else {
            res.send(data.output ? data : { output: "error" });
          }
        });
      } else {
        compiler.compileCPPWithInput(envData, code, input, data => {
          if (data.error) {
            res.send({ output: data.error });
          } else {
            res.send(data.output ? data : { output: "error" });
          }
        });
      }
    }

    // ---------- Java ----------
    else if (lang === "Java") {
      const envData = { OS: "windows" };
      
      // Replace the public class name with "Main" to match the filename
      const processedCode = code.replace(/public\s+class\s+\w+/g, 'public class Main');

      if (!input || input.trim() === "") {
        compiler.compileJava(envData, processedCode, data => {
          if (data.error) {
            res.send({ output: data.error });
          } else {
            res.send(data.output ? data : { output: "error" });
          }
        });
      } else {
        compiler.compileJavaWithInput(envData, processedCode, input, data => {
          if (data.error) {
            res.send({ output: data.error });
          } else {
            res.send(data.output ? data : { output: "error" });
          }
        });
      }
    }
     //compile route for python
    // ---------- Python ----------
    else if (lang === "Python") {
      const envData = { OS: "windows" }; //info
      
      if (!input || input.trim() === "") {
        compiler.compilePython(envData, code, function(data) {
          res.send(data.output ? data : { output: data.error || "error" });
        });
      } else {
        compiler.compilePythonWithInput(envData, code, input, function(data) {
          res.send(data.output ? data : { output: data.error || "error" });
        });
      }
    }

    // ---------- Unsupported ----------
    else {
      res.send({ output: "Unsupported language" });
    }
  } catch (err) {
    console.error(err);
    res.send({ output: err.message });
  }
});

// Start server
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
