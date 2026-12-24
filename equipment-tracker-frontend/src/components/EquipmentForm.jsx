
import { useEffect, useState } from "react";
import api from "../services/api";

function EquipmentForm({ onCreated, onCancel }) {
  const [name, setName] = useState("");
  const [typeId, setTypeId] = useState("");
  const [status, setStatus] = useState("AVAILABLE");

  const [equipmentTypes, setEquipmentTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load equipment types from backend
  useEffect(() => {
    const fetchEquipmentTypes = async () => {
      try {
        const response = await api.get("/equipment-types");
        setEquipmentTypes(response.data);
      } catch (err) {
        setError("Unable to load equipment types.");
        console.error(err);
      }
    };

    fetchEquipmentTypes();
  }, []);

  // Submit equipment to backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !typeId) {
      setError("Please enter the equipment name and select a type.");
      return;
    }

    const equipmentData = {
      name: name.trim(),
      typeId: Number(typeId),
      status: status
    };

    try {
      setLoading(true);

      const response = await api.post("/equipment", equipmentData);

      alert("Equipment created successfully!");

      setName("");
      setTypeId("");
      setStatus("AVAILABLE");

      if (onCreated) {
        onCreated(response.data);
      }
    } catch (err) {
      console.error("Error creating equipment:", err);

      setError(
        err.response?.data?.message ||
        "Failed to create equipment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="equipment-form-container">
      <h2>Add New Equipment</h2>
      <p>Enter the equipment details below.</p>

      {error && <div className="form-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Equipment Name</label>
          <input
            type="text"
            placeholder="Enter equipment name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Equipment Type</label>
          <select
            value={typeId}
            onChange={(e) => setTypeId(e.target.value)}
            required
          >
            <option value="">Select equipment type</option>

            {equipmentTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.typeName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="AVAILABLE">Available</option>
            <option value="IN_USE">In Use</option>
            <option value="MAINTENANCE">Maintenance</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Create Equipment"}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EquipmentForm;
