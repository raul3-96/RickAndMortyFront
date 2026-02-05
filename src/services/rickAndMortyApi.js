import axios from "axios";

const BASE_URL = "https://rickandmortyapi.com/api";

export const fetchCharacters = async (params = {}) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/character`, { params });
    return data;
  } catch (error) {
    console.error("Error fetching characters:", error);
    return null;
  }
};

export const fetchCharacterById = async (id) => {
  try {
    const { data } = await axios.get(`${BASE_URL}/character/${id}`);
    return data;
  } catch (error) {
    console.error("Error fetching character:", error);
    return null;
  }
};

export const fetchLocationByUrl = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error fetching location");
  return res.json();
};

export const fetchMultipleCharacters = async (urls) => {
  const ids = urls.map((u) => u.split("/").pop()).join(",");
  const res = await fetch(
    `https://rickandmortyapi.com/api/character/${ids}`
  );
  if (!res.ok) throw new Error("Error fetching characters");
  return res.json();
};

