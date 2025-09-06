import React, { useState } from "react";
import { X, UploadCloud, FileText, Trash2 } from "react-feather";
import { useNavigate } from "react-router-dom";

const ChatbotModal = ({ isOpen, onClose, onCreate }) => {
  const [chatbotName, setChatbotName] = useState("");
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!chatbotName || !file) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", chatbotName);
      formData.append("file", file);

      const response = await fetch("https://swntl0wf-8085.uks1.devtunnels.ms/chatbots", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Failed to create chatbot");

      const data = await response.json();
      console.log("✅ Chatbot created:", data);

      // Inform parent if needed
      if (onCreate) onCreate({ chatbotName, file });

      // Reset state
      setChatbotName("");
      setFile(null);
      onClose();

      // Navigate AFTER success
      navigate("/Interface");
    } catch (error) {
      console.error("❌ Error uploading chatbot:", error);
      alert("Error creating chatbot");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const isFormValid = chatbotName.trim() !== "" && file !== null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create New Chatbot</h2>
          <button onClick={onClose} className="close-button">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="chatbotName">Chatbot Name</label>
            <input
              id="chatbotName"
              type="text"
              value={chatbotName}
              onChange={(e) => setChatbotName(e.target.value)}
              placeholder="e.g., 'Customer Support Bot'"
              required
            />
          </div>

          <div className="form-group">
            <label>Source Document</label>
            <div
              className={`drop-zone ${isDragging ? "dragging" : ""}`}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="file-upload"
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt"
                hidden
              />
              <label htmlFor="file-upload" className="drop-zone-label">
                <UploadCloud size={48} />
                <p>
                  <strong>Drag & drop a file here</strong> or click to upload
                </p>
                <span>PDF, DOC, TXT (Max 5MB)</span>
              </label>
            </div>
          </div>

          {file && (
            <div className="file-preview">
              <FileText size={20} />
              <span className="file-name">{file.name}</span>
              <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
              <button type="button" onClick={removeFile} className="remove-file-button">
                <Trash2 size={18} />
              </button>
            </div>
          )}

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={!isFormValid || loading}>
              {loading ? "Creating..." : "Create Chatbot"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatbotModal;
