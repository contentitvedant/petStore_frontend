import React, { useEffect, useState } from "react";
import "./PetList.css";

export default function PetList() {
  const [pets, setPets] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/pets/getallpets")
      .then((res) => res.json())
      .then((data) => setPets(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="pet-container">
      {pets.map((pet) => (
        <div key={pet.id} className="pet-card">
          <img src={pet.imageUrl} alt={pet.name} className="pet-image" />
          <div className="pet-info">
            <h2 className="pet-name">{pet.name}</h2>
            <p className="pet-type">Breed: {pet.breed} | {pet.type}</p>
            <p className="pet-age">Age: {pet.age} years</p>
            <p className="pet-gender">Gender: {pet.gender}</p>
            <p className="pet-price">₹{pet.price}</p>
            <p className="pet-description">{pet.description}</p>
            <button className="buy-btn">Adopt Now</button>
          </div>
        </div>
      ))}
    </div>
  );
}