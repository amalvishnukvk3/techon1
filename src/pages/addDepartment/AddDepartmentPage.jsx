import React, { useState } from "react";
import './addDepartmentPage.css'

const AddDepartment = () => {
  const [formData, setFormData] = useState({ dept_name: "", description: "" });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: value 
    }));
    // Clear message when user starts typing again
    if (message) setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.dept_name.trim() || !formData.description.trim()) {
      setMessage("Please fill in all fields");
      return;
    }

    const token = localStorage.getItem("token");
    
    // Check if token exists
    if (!token) {
      setMessage("Authentication token not found. Please log in again.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://employee-react.onrender.com/emp/add-department", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token, // Fixed: added quotes around token
        },
        body: JSON.stringify({
          dept_name: formData.dept_name.trim(),
          description: formData.description.trim()
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Department added successfully!");
        setFormData({ dept_name: "", description: "" });
      } else {
        setMessage(data.message || "Failed to add department. Please try again.");
      }
    } catch (error) {
      console.error("Error adding department:", error);
      setMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-department-container">
      <h2>Add Department</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="dept_name">Department Name:</label>
          <input
            id="dept_name"
            type="text"
            name="dept_name"
            value={formData.dept_name}
            onChange={handleChange}
            required
            disabled={isSubmitting}
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            disabled={isSubmitting}
            rows={4}
          />
        </div>
        <button 
          type="submit" 
          disabled={isSubmitting}
        >
          {isSubmitting ? "Adding..." : "Add Department"}
        </button>
      </form>
      {message && (
        <p className={`message ${message.includes("successfully") ? "success" : "error"}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default AddDepartment;