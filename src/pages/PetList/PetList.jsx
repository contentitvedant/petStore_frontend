import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PetList.css";

export default function PetList() {
  const [pets, setPets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/pets/getallpets", {
          credentials: "include", // send HTTP-only cookie
        });

        if (res.status === 401 || res.status === 403) {
          alert("You are not authenticated! Please login first.");
          navigate("/"); // redirect to login page
          return;
        }

        const data = await res.json();
        setPets(data);
      } catch (err) {
        console.error("Failed to fetch pets:", err);
      }
    };

    fetchPets();
  }, [navigate]);

  return (
    <div className="pet-container">
      <h1>PET CARDS</h1>
      {pets.length === 0 ? (
        <p>No pets available.</p>
      ) : (
        pets.map((pet) => (
          <div key={pet.id} className="pet-card">
            <img src={pet.imageUrl} alt={pet.name} className="pet-image" />
            <div className="pet-info">
              <h2 className="pet-name">{pet.name}</h2>
              <p className="pet-type">
                Breed: {pet.breed} | {pet.type}
              </p>
              <p className="pet-age">Age: {pet.age} years</p>
              <p className="pet-gender">Gender: {pet.gender}</p>
              <p className="pet-price">₹{pet.price}</p>
              <p className="pet-description">{pet.description}</p>
              <button className="buy-btn">Adopt Now</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
