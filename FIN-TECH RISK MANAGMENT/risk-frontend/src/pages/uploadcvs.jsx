import { useState } from "react";

export default function UploadCSV() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [rowStatus, setRowStatus] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.name.toLowerCase().endsWith(".csv")) {
      setFile(selectedFile);
      setMessage("");
      setProgress(0);
    } else {
      setFile(null);
      setMessage("Please select a valid CSV file");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];

    if (droppedFile && droppedFile.name.toLowerCase().endsWith(".csv")) {
      setFile(droppedFile);
      setMessage("");
      setProgress(0);
    } else {
      setFile(null);
      setMessage("Please drop a valid CSV file");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleUpload = () => {
    if (!file) {
      setMessage("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://localhost:5000/api/uploadcsv");

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        const percent = Math.round((e.loaded * 100) / e.total);
        setProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        try {
          const response = JSON.parse(xhr.responseText);
          setRowStatus(response.message || "");
          setMessage("Upload successful!");
        } catch (err) {
          setMessage("Upload successful, but couldn't parse server response.");
        }
      } else {
        setMessage("Upload failed");
      }
    };

    xhr.onerror = () => setMessage("Upload error");
    xhr.send(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div
        className="bg-white w-full max-w-lg p-10 rounded shadow-md border-dashed border-2 border-green-600"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <h1 className="text-xl font-bold mb-4">Upload CSV File</h1>

        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="mb-4"
        />

        {file && <p className="text-sm text-green-600 mb-2">📂 {file.name}</p>}

        <button
          onClick={handleUpload}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Upload
        </button>

        {progress > 0 && (
          <div className="mt-4">
            <div className="w-full bg-gray-200 h-4 rounded">
              <div
                className="bg-green-500 h-4 rounded"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-center mt-1">{progress}% uploaded</p>
          </div>
        )}

        {(message || rowStatus) && (
          <p className="mt-4 text-center text-sm text-blue-800">
            {message} {rowStatus}
          </p>
        )}
      </div>
    </div>
  );
}
