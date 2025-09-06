import React, { useRef } from "react";

const UploadPdfButton = () => {
  const fileInputRef = useRef(null);

  const handleUpload = async () => {
    const file = fileInputRef.current.files[0];
    if (!file) {
      alert("Please select a PDF file first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file); // 👈 backend should expect "file"

    try {
      const response = await fetch("https://swntl0wf-8085.uks1.devtunnels.ms/chatbots", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const data = await response.json();
      console.log("Upload success:", data);
      alert("PDF uploaded successfully!");
    } catch (error) {
      console.error("Error uploading PDF:", error);
      alert("Upload failed!");
    }
  };


};

export default UploadPdfButton;
