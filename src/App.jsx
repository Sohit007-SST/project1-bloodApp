import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("All");
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState({});
  const [search, setSearch] = useState("");

  const bloodGroups = ["A+", "B+", "AB+", "O+", "A-", "B-", "AB-", "O-"];

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const donorsWithBlood = data.map((user) => ({
          ...user,
          bloodGroup:
            bloodGroups[Math.floor(Math.random() * bloodGroups.length)],
          available: Math.random() > 0.3,
        }));

        setDonors(donorsWithBlood);
        setFilteredDonors(donorsWithBlood);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let data = donors;

    if (bloodGroup !== "All") {
      data = data.filter((d) => d.bloodGroup === bloodGroup);
    }

    if (search) {
      data = data.filter((d) =>
        d.address.city.toLowerCase().includes(search.toLowerCase()),
      );
    }

    setFilteredDonors(data);
  }, [bloodGroup, search, donors]);

  const requestHelp = (id) => {
    setRequests({
      ...requests,
      [id]: true,
    });
  };

  const availableCount = donors.filter((d) => d.available).length;

  return (
    <div className="container">
      <div className="header">
        <h1>🩸 Blood Donor Finder</h1>
        <p>Find life-saving donors near you</p>
        <p>Available Donors: {availableCount}</p>
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by city..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          onChange={(e) => setBloodGroup(e.target.value)}
          value={bloodGroup}
        >
          <option value="All">All Groups</option>
          {bloodGroups.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </select>
      </div>

      {loading && <h2 className="message">Loading donors...</h2>}

      {!loading && filteredDonors.length === 0 && (
        <h2 className="message">No donors found</h2>
      )}

      <div className="grid">
        {filteredDonors.map((donor) => (
          <div className="card" key={donor.id}>
            <div className="badge">{donor.bloodGroup}</div>

            <h3>{donor.name}</h3>

            <p>
              <b>City:</b> {donor.address.city}
            </p>

            <p>
              <b>Status:</b>{" "}
              <span className={donor.available ? "available" : "not-available"}>
                {donor.available ? "Available" : "Not Available"}
              </span>
            </p>

            {requests[donor.id] ? (
              <button className="sent">Request Sent ✅</button>
            ) : (
              <button
                disabled={!donor.available}
                onClick={() => requestHelp(donor.id)}
              >
                Request Help
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
