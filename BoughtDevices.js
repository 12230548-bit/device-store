import { useContext, useMemo, useState } from "react";
import { devicesContext } from "./DevicesProvider";
import "./design.css";

export default function BoughtDevices() {
  const { boughtDevices = [], DeleteDevice, UpdateDeviceCount } = useContext(devicesContext);

  const [editId, setEditId] = useState(null);
  const [countValue, setCountValue] = useState(1);
  const [sortOrder, setSortOrder] = useState("asc");

  function toggleSort() {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  }

  function parsePrice(raw) {
    if (typeof raw === "number") return raw;
    if (typeof raw === "string") {
      const cleaned = raw.replace(/\$/g, "").replace(/,/g, "").trim();
      const n = Number(cleaned);
      return Number.isFinite(n) ? n : 0;
    }
    return 0;
  }

  const sortedDevices = useMemo(() => {
    return [...boughtDevices].sort((a, b) => {
      const priceA = parsePrice(a.price) * (Number(a.count) || 1);
      const priceB = parsePrice(b.price) * (Number(b.count) || 1);
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });
  }, [boughtDevices, sortOrder]);

  const totalCost = useMemo(() => {
    return boughtDevices.reduce((sum, device) => {
      return sum + parsePrice(device.price) * (Number(device.count) || 1);
    }, 0);
  }, [boughtDevices]);

  return (
    <div>
      <ul>
        {sortedDevices.map((device) => {
          const finalPrice = parsePrice(device.price) * (Number(device.count) || 1);

          return (
            <li key={device.id} className="device-item">
              <div>
                <strong>{device.name}</strong> — {finalPrice}$ | Count: {device.count}
              </div>

              {editId === device.id ? (
                <div className="edit-section">
                  <input
                    type="number"
                    min="1"
                    value={countValue}
                    onChange={(e) => {
                      const n = Number(e.target.value);
                      setCountValue(Number.isFinite(n) && n > 0 ? n : "");
                    }}
                    style={{ width: 80 }}
                  />
                  <button className="save-btn" onClick={() => {
                    const finalCount = Number(countValue) > 0 ? Number(countValue) : 1;
                    UpdateDeviceCount(device.id, finalCount);
                    setEditId(null);
                  }}>
                    Save
                  </button>
                  <button className="cancel-btn" onClick={() => setEditId(null)}>
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="edit-section">
                  <button
                    className="edit-btn new-edit-btn"
                    onClick={() => {
                      setEditId(device.id);
                      setCountValue(Number(device.count) || 1);
                    }}
                  >
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => DeleteDevice(device.id)}>
                    Delete
                  </button>
                </div>
              )}
            </li>
          );
        })}

        {sortedDevices.length === 0 && <li>No devices bought yet.</li>}
      </ul>

      {/* Shadowed rectangle for sort button + total cost */}
      <div className="total-sort-box">
        <button className="sort-btn" onClick={toggleSort}>
          Sort by {sortOrder === "asc" ? "ascending" : "descending"}
        </button>
        <h3>Total Cost: ${totalCost}</h3>
      </div>
    </div>
  );
}

  
   



  








