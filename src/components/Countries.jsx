import { useState, useEffect } from "react";

export default function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users/");
        const data = await res.json();
        setCountries(data ?? []);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);

  return (
    <main>
      <h1 className="text-6xl text-center font-medium">
        This is the api data returned
      </h1>

      <section className="grid grid-cols-4 gap-4 max-w-6xl mx-auto my-6">
        {countries.map((c) => (
          <div className="p-2 border border-gray-200 text-md">
            <p>{c.name}</p>
            <p>{c.username}</p>
            <p>{c.phone}</p>
            <p>{c.website}</p>
          </div>
        ))}
      </section>
    </main>
  );
}