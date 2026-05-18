import { useState, useEffect } from "react";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const savedFiles = localStorage.getItem("cloudFiles");

    if (savedFiles) {
      setFiles(JSON.parse(savedFiles));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cloudFiles", JSON.stringify(files));
  }, [files]);

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  const handleUpload = (e) => {
    const uploadedFile = e.target.files[0];

    if (!uploadedFile) return;

    const reader = new FileReader();

    reader.onload = () => {
      const newFile = {
        name: uploadedFile.name,
        size: (uploadedFile.size / 1024).toFixed(2) + " KB",
        data: reader.result,
      };

      setFiles([...files, newFile]);
    };

    reader.readAsDataURL(uploadedFile);
  };

  const handleDelete = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
  };

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md">
          <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Secure Cloud Storage
          </h1>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full border p-3 rounded-xl"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border p-3 rounded-xl"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700">
              Login
            </button>
          </form>

          <div className="mt-4 text-gray-500 text-sm text-center">
            Username: admin | Password: 1234
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-lg flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">
              Secure Cloud Storage Dashboard
            </h1>

            <p className="mt-2">
              Upload, manage and download files securely.
            </p>
          </div>

          <button
            onClick={() => setLoggedIn(false)}
            className="bg-white text-blue-600 px-5 py-2 rounded-xl font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">
          <h2 className="text-2xl font-bold mb-4">Upload File</h2>

          <input
            type="file"
            onChange={handleUpload}
            className="border p-3 rounded-xl w-full"
          />
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mt-6">
          <h2 className="text-2xl font-bold mb-4">Uploaded Files</h2>

          {files.length === 0 ? (
            <p className="text-gray-500">No files uploaded.</p>
          ) : (
            <div className="space-y-4">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-100 p-4 rounded-2xl"
                >
                  <div>
                    <h3 className="font-semibold">{file.name}</h3>
                    <p className="text-gray-500 text-sm">{file.size}</p>
                  </div>

                  <div className="space-x-2">
                    <a
                      href={file.data}
                      download={file.name}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl"
                    >
                      Download
                    </a>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}