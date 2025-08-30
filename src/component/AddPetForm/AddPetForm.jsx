import { useState } from "react";
import axios from "axios";
import "./AddPetForm.css"

export default function AddPetForm() {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [age, setAge] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [breed, setBreed] = useState("");
  const [gender, setGender] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("type", type);
    formData.append("age", age);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("breed", breed);
    formData.append("gender", gender);
     formData.append("file", file);

    try {
      await axios.post("http://localhost:8080/api/pets/create", formData, { headers: { "Content-Type": "multipart/form-data" }});
      alert("Pet added successfully!");
      console.log("pet added successfully");
    } catch {
      alert("Error adding pet");
    }
  };

  return (
    <div className="addpet-container">
      <div className="addpet-image">
        <img src= 'addpetImage.jpg' alt="Pet Illustration" />
      </div>

      <form onSubmit={handleSubmit} className="addpet-form">
        <h2 className="form-title">Add New Pet</h2>

        <div className="form-group">
          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input placeholder="Type" value={type} onChange={e => setType(e.target.value)} />
        </div>

        <div className="form-group">
          <input placeholder="Age" value={age} onChange={e => setAge(e.target.value)} />
          <input placeholder="Breed" value={breed} onChange={e => setBreed(e.target.value)} />
        </div>

        <div className="form-group">
          <input placeholder="Gender" value={gender} onChange={e => setGender(e.target.value)} />
          <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        </div>

        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />

        <input type="file" onChange={e => setFile(e.target.files[0])} className="file-input" />

        <button type="submit" className="submit-btn">Add Pet</button>
      </form>
    </div>
  );
}
