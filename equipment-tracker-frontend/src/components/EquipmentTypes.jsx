
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, RefreshCw } from "lucide-react";
import api from "../services/api";
import { connectEquipmentTypeSocket } from "../services/websocket";

function EquipmentTypes() {
    const [types, setTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [typeName, setTypeName] = useState("");
    const [description, setDescription] = useState("");

    // Fetch all equipment types
    const loadTypes = async () => {
        try {
            setError("");
            const response = await api.get("/equipment-types");
            setTypes(response.data);
        } catch (err) {
            console.error("Error loading equipment types:", err);
            setError(
                err.response?.data?.message ||
                "Unable to load equipment types."
            );
        } finally {
            setLoading(false);
        }
    };

    // Load types and connect WebSocket
    useEffect(() => {
        loadTypes();

        const disconnect = connectEquipmentTypeSocket((event) => {
            setTypes((previous) => {
                switch (event.eventType) {
                    case "CREATE":
                        if (!event.equipmentType) return previous;

                        return [
                            event.equipmentType,
                            ...previous.filter(
                                item => item.id !== event.equipmentTypeId
                            )
                        ];

                    case "UPDATE":
                        if (!event.equipmentType) return previous;

                        return previous.map((item) =>
                            item.id === event.equipmentTypeId
                                ? event.equipmentType
                                : item
                        );

                    case "DELETE":
                        return previous.filter(
                            item => item.id !== event.equipmentTypeId
                        );

                    default:
                        return previous;
                }
            });
        });

        return () => disconnect();
    }, []);

    // Clear form
    const resetForm = () => {
        setTypeName("");
        setDescription("");
        setEditingId(null);
        setShowForm(false);
        setError("");
    };

    // Open create form
    const handleCreate = () => {
        resetForm();
        setShowForm(true);
    };

    // Open update form
    const handleEdit = (type) => {
        setEditingId(type.id);
        setTypeName(type.typeName || "");
        setDescription(type.description || "");
        setError("");
        setShowForm(true);
    };

    // Create or update equipment type
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!typeName.trim()) {
            setError("Equipment type name is required.");
            return;
        }

        const data = {
            typeName: typeName.trim(),
            description: description.trim()
        };

        try {
            setSaving(true);
            setError("");

            if (editingId) {
                await api.put(`/equipment-types/${editingId}`, data);
            } else {
                await api.post("/equipment-types", data);
            }

            // WebSocket broadcasts the change to all connected tabs.
            // Refresh this page as well to ensure the saved data is shown.
            await loadTypes();
            resetForm();

        } catch (err) {
            console.error("Error saving equipment type:", err);
            setError(
                err.response?.data?.message ||
                "Unable to save equipment type."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete equipment type
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this equipment type?"
        );

        if (!confirmed) return;

        try {
            setError("");
            await api.delete(`/equipment-types/${id}`);

            // WebSocket will notify all connected tabs.
            await loadTypes();

        } catch (err) {
            console.error("Error deleting equipment type:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete equipment type. It may be linked to equipment."
            );
        }
    };

    return (
        <div className="equipment-section">

            {/* Page Header */}
            <div className="section-header">
                <div>
                    <h2>Equipment Types</h2>
                    <p>Manage the types of equipment in your system.</p>
                </div>

                <div className="equipment-type-actions">
                    <button
                        className="secondary-button"
                        onClick={loadTypes}
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>

                    <button
                        className="primary-button"
                        onClick={handleCreate}
                    >
                        <Plus size={17} />
                        Create New Type
                    </button>
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {/* Create / Update Form */}
            {showForm && (
                <div className="type-form-card">

                    <div className="type-form-header">
                        <h3>
                            {editingId
                                ? "Update Equipment Type"
                                : "Create New Equipment Type"}
                        </h3>

                        <button
                            className="icon-button"
                            type="button"
                            onClick={resetForm}
                        >
                            <X size={19} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Type Name</label>

                            <input
                                type="text"
                                placeholder="Example: Laptop"
                                value={typeName}
                                onChange={(e) => setTypeName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Description</label>

                            <textarea
                                placeholder="Enter a short description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                            />
                        </div>

                        <div className="form-actions">

                            <button
                                type="submit"
                                className="primary-button"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Type"
                                        : "Create Type"}
                            </button>

                            <button
                                type="button"
                                className="secondary-button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* Equipment Types Table */}
            <div className="table-wrapper">

                {loading ? (
                    <div className="empty-state">
                        Loading equipment types...
                    </div>
                ) : (

                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Equipment Type</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {types.map((type) => (
                                <tr key={type.id}>

                                    <td>#{type.id}</td>

                                    <td className="equipment-name">
                                        {type.typeName}
                                    </td>

                                    <td>
                                        <div className="action-buttons">

                                            <button
                                                className="edit-button"
                                                onClick={() => handleEdit(type)}
                                                title="Update"
                                            >
                                                <Pencil size={16} />
                                                Update
                                            </button>

                                            <button
                                                className="delete-button"
                                                onClick={() => handleDelete(type.id)}
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {!loading && types.length === 0 && (
                    <div className="empty-state">
                        No equipment types found. Create your first type.
                    </div>
                )}

            </div>

        </div>
    );
}

export default EquipmentTypes;
