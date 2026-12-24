
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTypes from "./components/EquipmentTypes";
import { useAuth } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    Package,
    Tags,
    Bell,
    Search,
    Plus,
    RefreshCw,
    Activity,
    CheckCircle,
    Wrench,
    Menu,
    Pencil,
    Trash2,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

import api from "./services/api";
import { connectEquipmentSocket } from "./services/websocket";

function App() {
    const [equipment, setEquipment] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activePage, setActivePage] = useState("Dashboard");
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const [editingEquipment, setEditingEquipment] = useState(null);
    const [equipmentTypes, setEquipmentTypes] = useState([]);
    const [editForm, setEditForm] = useState({
        name: "",
        typeId: "",
        status: "AVAILABLE"
    });
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

const [updating, setUpdating] = useState(false);


    const loadEquipment = async () => {
        try {
            setError("");

            const response = await api.get("/equipment", {
                params: {
                    pageNo: 0,
                    pageSize: 100
                }
            });

            setEquipment(response.data.content || []);
        } catch (err) {
            console.error("Error loading equipment:", err);
            setError("Unable to load equipment. Check your backend connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadEquipment();

        const disconnect = connectEquipmentSocket((event) => {
            setEquipment((previous) => {
                switch (event.eventType) {
                    case "CREATE":
                        return [
                            event.equipment,
                            ...previous.filter(item => item.id !== event.equipmentId)
                        ];

                    case "UPDATE":
                        return previous.map(item =>
                            item.id === event.equipmentId
                                ? event.equipment
                                : item
                        );

                    case "DELETE":
                        return previous.filter(
                            item => item.id !== event.equipmentId
                        );

                    default:
                        return previous;
                }
            });
        });

        return () => disconnect();
    }, []);

    const total = equipment.length;

    const available = equipment.filter(
        item => item.status === "AVAILABLE"
    ).length;

    const inUse = equipment.filter(
        item => item.status === "IN_USE"
    ).length;

    const maintenance = equipment.filter(
        item => item.status === "MAINTENANCE"
    ).length;

    const filteredEquipment = equipment.filter(item =>
        (item.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (item.typeName || "").toString().toLowerCase().includes(search.toLowerCase())
    );

    const totalPages = Math.max(1, Math.ceil(filteredEquipment.length / pageSize));

    const paginatedEquipment = filteredEquipment.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize
    );

    const statusClass = (status) => {
        switch (status) {
            case "AVAILABLE":
                return "available";
            case "IN_USE":
                return "in-use";
            case "MAINTENANCE":
                return "maintenance";
            default:
                return "unknown";
        }
    };

    const handleEquipmentCreated = (newEquipment) => {
        setEquipment(previous => [
            newEquipment,
            ...previous.filter(item => item.id !== newEquipment.id)
        ]);
        setActivePage("Equipment");
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this equipment?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/equipment/${id}`);

            setEquipment(previous =>
                previous.filter(item => item.id !== id)
            );

            alert("Equipment deleted successfully.");
        } catch (err) {
            console.error("Delete error:", err);
            alert(
                err.response?.data?.message ||
                "Unable to delete equipment."
            );
        }
    };

   
const handleEdit = async (item) => {
    try {
        const response = await api.get("/equipment-types");

        const types = response.data.content || response.data;
        setEquipmentTypes(Array.isArray(types) ? types : []);

        setEditForm({
            name: item.name || "",
            typeId: String(item.typeId ?? item.typeName?.id ?? ""),
            status: item.status || "AVAILABLE"
        });

        setEditingEquipment(item);
    } catch (err) {
        console.error("Error loading equipment types:", err);
        alert("Unable to load equipment types.");
    }
};

const handleUpdateEquipment = async (e) => {
    e.preventDefault();

    if (!editForm.name.trim() || !editForm.typeId || !editForm.status) {
        alert("Please fill in all equipment details.");
        return;
    }

    try {
        setUpdating(true);

        const response = await api.put(
            `/equipment/${editingEquipment.id}`,
            {
                name: editForm.name.trim(),
                typeId: Number(editForm.typeId),
                status: editForm.status
            }
        );

        setEquipment(previous =>
            previous.map(item =>
                item.id === editingEquipment.id
                    ? response.data
                    : item
            )
        );

        setEditingEquipment(null);
        alert("Equipment updated successfully.");
    } catch (err) {
        console.error("Update error:", err);
        alert(
            err.response?.data?.message ||
            "Unable to update equipment."
        );
    } finally {
        setUpdating(false);
    }
};


    const navigation = [
        { name: "Dashboard", icon: LayoutDashboard },
        { name: "Equipment", icon: Package },
        { name: "Equipment Types", icon: Tags }
    ];

    return (
        <div className="app-layout">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">
                        <Package size={23} />
                    </div>
                    <div>
                        <h2>EyeROV</h2>
                        <span>Equipment Tracker</span>
                    </div>
                </div>

                <div className="menu-label">MAIN MENU</div>

                <nav>
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.name}
                                className={`nav-item ${activePage === item.name ? "active" : ""}`}
                                onClick={() => {
                                    setActivePage(item.name);
                                    setSearch("");
                                    setCurrentPage(1);
                                }}
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </button>
                        );
                    })}
                </nav>

                <div className="sidebar-footer">
                    <div className="connection-indicator"></div>
                    <div>
                        <strong>System Status</strong>
                        <span>Equipment monitoring</span>
                    </div>
                </div>
                <div className="user-section">

                    <span>
                        {user?.fullName}
                    </span>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                </div>
            </aside>

            <main className="main-content">

                <header className="topbar">
                    <div className="mobile-menu">
                        <Menu size={22} />
                    </div>

                    <div>
                        <h3>{activePage}</h3>
                        <p>Manage and monitor your equipment</p>
                    </div>

                    <div className="topbar-right">
                        <div className="live-indicator">
                            <span></span>
                            Live monitoring
                        </div>

                        <button className="icon-button" title="Notifications">
                            <Bell size={19} />
                        </button>

                        <div className="profile">
                            <div className="avatar">EY</div>
                            <div className="profile-info">
                                <strong>Administrator</strong>
                                <span>Equipment Manager</span>
                            </div>
                        </div>
                    </div>
                </header>

                <section className="page-content">

                    {activePage === "Equipment" && (
                        <>
                            <div className="welcome-section">
                                <div>
                                    <h1>Equipment Management</h1>
                                    <p>View, manage and monitor all registered equipment.</p>
                                </div>

                                <button
                                    className="primary-button"
                                    onClick={() => setActivePage("Add Equipment")}
                                >
                                    <Plus size={17} />
                                    Add Equipment
                                </button>
                            </div>

                            <div className="equipment-section">
                                <div className="section-header">
                                    <div>
                                        <h2>Equipment List</h2>
                                        <p>All registered equipment records</p>
                                    </div>

                                    <button
                                        className="secondary-button"
                                        onClick={loadEquipment}
                                    >
                                        <RefreshCw size={16} />
                                        Refresh
                                    </button>
                                </div>

                                <div className="table-toolbar">
                                    <div className="search-box">
                                        <Search size={18} />
                                        <input
                                            type="text"
                                            placeholder="Search equipment..."
                                            value={search}
                                            onChange={(e) => {
                                                setSearch(e.target.value);
                                                setCurrentPage(1);
                                            }}
                                        />
                                    </div>

                                    <span className="equipment-count">
                                        {filteredEquipment.length} equipment
                                    </span>
                                </div>

                                {error && (
                                    <div className="error-message">{error}</div>
                                )}

                                {loading ? (
                                    <div className="empty-state">
                                        Loading equipment...
                                    </div>
                                ) : (
                                    <>
                                        <div className="table-wrapper">
                                            <table>
                                                <thead>
                                                    <tr>
                                                        <th>ID</th>
                                                        <th>Equipment Name</th>
                                                        <th>Equipment Type</th>
                                                        <th>Status</th>
                                                        <th>Actions</th>
                                                    </tr>
                                                </thead>

                                                <tbody>
                                                    {paginatedEquipment.map(item => (
                                                        <tr key={item.id}>
                                                            <td>#{item.id}</td>

                                                            <td className="equipment-name">
                                                                {item.name}
                                                            </td>

                                                            <td>
                                                                {typeof item.typeName === "string"
                                                                    ? item.typeName
                                                                    : item.typeName?.typeName || "—"}
                                                            </td>

                                                            <td>
                                                                <span className={`status-badge ${statusClass(item.status)}`}>
                                                                    {item.status?.replace("_", " ")}
                                                                </span>
                                                            </td>

                                                            <td>
                                                                <div className="action-buttons">
                                                                    <button
                                                                        className="edit-button"
                                                                        onClick={() => handleEdit(item)}
                                                                        title="Edit equipment"
                                                                    >
                                                                        <Pencil size={14} />
                                                                        Edit
                                                                    </button>

                                                                    <button
                                                                        className="delete-button"
                                                                        onClick={() => handleDelete(item.id)}
                                                                        title="Delete equipment"
                                                                    >
                                                                        <Trash2 size={14} />
                                                                        Delete
                                                                    </button>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>

                                            {filteredEquipment.length === 0 && (
                                                <div className="empty-state">
                                                    No equipment found.
                                                </div>
                                            )}
                                        </div>

                                        <div className="pagination">
                                            <span>
                                                Showing {
                                                    filteredEquipment.length === 0
                                                        ? 0
                                                        : (currentPage - 1) * pageSize + 1
                                                } to {
                                                    Math.min(currentPage * pageSize, filteredEquipment.length)
                                                } of {filteredEquipment.length} records
                                            </span>

                                            <div className="pagination-controls">
                                                <button
                                                    className="pagination-button"
                                                    disabled={currentPage === 1}
                                                    onClick={() => setCurrentPage(p => p - 1)}
                                                >
                                                    <ChevronLeft size={16} />
                                                    Previous
                                                </button>

                                                <span className="page-number">
                                                    {currentPage} / {totalPages}
                                                </span>

                                                <button
                                                    className="pagination-button"
                                                    disabled={currentPage >= totalPages}
                                                    onClick={() => setCurrentPage(p => p + 1)}
                                                >
                                                    Next
                                                    <ChevronRight size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    )}

                    {activePage === "Add Equipment" && (
                        <EquipmentForm
                            onCreated={handleEquipmentCreated}
                            onCancel={() => setActivePage("Equipment")}
                        />
                    )}

                    {activePage === "Equipment Types" && (
                        <EquipmentTypes />
                    )}

                    {activePage === "Dashboard" && (
                        <>
                            <div className="welcome-section">
                                <div>
                                    <h1>Equipment Overview</h1>
                                    <p>Here's what's happening with your equipment today.</p>
                                </div>

                                <button
                                    className="secondary-button"
                                    onClick={loadEquipment}
                                >
                                    <RefreshCw size={16} />
                                    Refresh
                                </button>
                            </div>

                            <div className="stats-grid">
                                <div className="stat-card">
                                    <div className="stat-top">
                                        <span>Total Equipment</span>
                                        <div className="stat-icon blue">
                                            <Package size={21} />
                                        </div>
                                    </div>
                                    <h2>{total}</h2>
                                    <p>Registered equipment</p>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-top">
                                        <span>Available</span>
                                        <div className="stat-icon green">
                                            <CheckCircle size={21} />
                                        </div>
                                    </div>
                                    <h2>{available}</h2>
                                    <p>Ready for use</p>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-top">
                                        <span>In Use</span>
                                        <div className="stat-icon orange">
                                            <Activity size={21} />
                                        </div>
                                    </div>
                                    <h2>{inUse}</h2>
                                    <p>Currently in operation</p>
                                </div>

                                <div className="stat-card">
                                    <div className="stat-top">
                                        <span>Maintenance</span>
                                        <div className="stat-icon red">
                                            <Wrench size={21} />
                                        </div>
                                    </div>
                                    <h2>{maintenance}</h2>
                                    <p>Requires attention</p>
                                </div>
                            </div>

                            <div className="equipment-section">
                                <div className="section-header">
                                    <div>
                                        <h2>Equipment List</h2>
                                        <p>View and monitor registered equipment</p>
                                    </div>

                                    <button
                                        className="primary-button"
                                        onClick={() => setActivePage("Equipment")}
                                    >
                                        <Package size={17} />
                                        View Equipment
                                    </button>
                                </div>

                                <div className="table-wrapper">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Equipment Name</th>
                                                <th>Equipment Type</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {equipment.slice(0, 5).map(item => (
                                                <tr key={item.id}>
                                                    <td>#{item.id}</td>
                                                    <td className="equipment-name">{item.name}</td>
                                                    <td>
                                                        {typeof item.typeName === "string"
                                                            ? item.typeName
                                                            : item.typeName?.typeName || "—"}
                                                    </td>
                                                    <td>
                                                        <span className={`status-badge ${statusClass(item.status)}`}>
                                                            {item.status?.replace("_", " ")}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>

                                    {equipment.length === 0 && !loading && (
                                        <div className="empty-state">
                                            No equipment registered yet.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}


                  {editingEquipment && (
                      <div className="modal-overlay">
                          <div className="equipment-modal">

                              <div className="modal-header">
                                  <div>
                                      <h2>Update Equipment</h2>
                                      <p>Edit equipment information below.</p>
                                  </div>

                                  <button
                                      type="button"
                                      className="modal-close"
                                      onClick={() => setEditingEquipment(null)}
                                  >
                                      ×
                                  </button>
                              </div>

                              <form onSubmit={handleUpdateEquipment}>

                                  <div className="form-group">
                                      <label>Equipment Name</label>
                                      <input
                                          type="text"
                                          placeholder="Enter equipment name"
                                          value={editForm.name}
                                          onChange={(e) =>
                                              setEditForm({
                                                  ...editForm,
                                                  name: e.target.value
                                              })
                                          }
                                          required
                                      />
                                  </div>

                                  <div className="form-group">
                                      <label>Equipment Type</label>
                                      <select
                                          value={editForm.typeId}
                                          onChange={(e) =>
                                              setEditForm({
                                                  ...editForm,
                                                  typeId: e.target.value
                                              })
                                          }
                                          required
                                      >
                                          <option value="">Select equipment type</option>

                                          {equipmentTypes.map(type => (
                                              <option key={type.id} value={type.id}>
                                                  {type.typeName}
                                              </option>
                                          ))}
                                      </select>
                                  </div>

                                  <div className="form-group">
                                      <label>Equipment Status</label>
                                      <select
                                          value={editForm.status}
                                          onChange={(e) =>
                                              setEditForm({
                                                  ...editForm,
                                                  status: e.target.value
                                              })
                                          }
                                          required
                                      >
                                          <option value="AVAILABLE">Available</option>
                                          <option value="IN_USE">In Use</option>
                                          <option value="MAINTENANCE">Maintenance</option>
                                      </select>
                                  </div>

                                  <div className="modal-actions">
                                      <button
                                          type="button"
                                          className="secondary-button"
                                          onClick={() => setEditingEquipment(null)}
                                          disabled={updating}
                                      >
                                          Cancel
                                      </button>

                                      <button
                                          type="submit"
                                          className="primary-button"
                                          disabled={updating}
                                      >
                                          {updating ? "Updating..." : "Update Equipment"}
                                      </button>
                                  </div>

                              </form>
                          </div>
                      </div>
                  )}
                </section>
            </main>
        </div>
    );
}

export default App;
