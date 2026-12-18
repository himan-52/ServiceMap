
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/services";

function App() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [dependencyId, setDependencyId] = useState("");
  const [impact, setImpact] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadServices = async () => {
    try {
      const response = await axios.get(API);
      setServices(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load services.");
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const addService = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      await axios.post(API, { name, description });
      setName("");
      setDescription("");
      setMessage("Service added successfully.");
      await loadServices();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add service.");
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    setError("");
    setMessage("");

    try {
      await axios.delete(`${API}/${id}`);
      setImpact(null);
      setMessage("Service deleted successfully.");
      await loadServices();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete service.");
    }
  };

  const addDependency = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!selectedService || !dependencyId) {
      setError("Select both services first.");
      return;
    }

    try {
      await axios.post(
        `${API}/${selectedService}/dependencies/${dependencyId}`
      );
      setMessage("Dependency added successfully.");
      setSelectedService("");
      setDependencyId("");
      await loadServices();
    } catch (err) {
      setError(err.response?.data?.message || "Could not add dependency.");
    }
  };

  const analyseImpact = async (id) => {
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.get(`${API}/${id}/impact`);
      setImpact(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Impact analysis failed.");
      setImpact(null);
    } finally {
      setLoading(false);
    }
  };

  const getDependencyNames = (service) =>
    service.dependsOn?.map((item) => item.name).join(", ") || "None";

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h1>ServiceMap</h1>
            <p>Service Dependency & Impact Tracker</p>
          </div>
        </div>
        <div className="status"><span /> System dashboard</div>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">SERVICE MANAGEMENT</p>
            <h2>Understand your service ecosystem.</h2>
            <p className="subtext">
              Manage dependencies and discover what happens when a service fails.
            </p>
          </div>
          <div className="welcome-icon">⌘</div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>Total services</span>
            <strong>{services.length}</strong>
          </div>
          <div className="stat-card">
            <span>Services with dependencies</span>
            <strong>{services.filter(s => s.dependsOn?.length > 0).length}</strong>
          </div>
          <div className="stat-card">
            <span>Independent services</span>
            <strong>{services.filter(s => !s.dependsOn?.length).length}</strong>
          </div>
        </section>

        {error && <div className="notice error">{error}</div>}
        {message && <div className="notice success">{message}</div>}

        <section className="workspace">
          <div className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">01 / REGISTER</p>
                <h3>Add a service</h3>
              </div>
              <span className="panel-icon">＋</span>
            </div>

            <form onSubmit={addService}>
              <label>Service name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Payments"
                required
                maxLength={60}
              />

              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What does this service do?"
                rows="3"
                maxLength={250}
              />

              <button className="primary-button" type="submit">
                Add service
              </button>
            </form>
          </div>

          <div className="panel">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">02 / CONNECT</p>
                <h3>Define dependency</h3>
              </div>
              <span className="panel-icon">↗</span>
            </div>

            <form onSubmit={addDependency}>
              <label>Service that depends on another</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                required
              >
                <option value="">Select dependent service</option>
                {services.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service.name}
                  </option>
                ))}
              </select>

              <label>Service it depends on</label>
              <select
                value={dependencyId}
                onChange={(e) => setDependencyId(e.target.value)}
                required
              >
                <option value="">Select required service</option>
                {services
                  .filter((s) => s._id !== selectedService)
                  .map((service) => (
                    <option key={service._id} value={service._id}>
                      {service.name}
                    </option>
                  ))}
              </select>

              <p className="hint">
                Example: Orders depends on Payments.
              </p>

              <button
                className="primary-button"
                type="submit"
                disabled={services.length < 2}
              >
                Add dependency
              </button>
            </form>
          </div>
        </section>

        <section className="panel service-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">03 / INVENTORY</p>
              <h3>Registered services</h3>
              <p className="hint">Your services and their dependencies.</p>
            </div>
            <button className="refresh-button" onClick={loadServices}>
              ↻ Refresh
            </button>
          </div>

          {services.length === 0 ? (
            <div className="empty-state">
              <span>◇</span>
              <h4>No services registered yet</h4>
              <p>Add your first service using the form above.</p>
            </div>
          ) : (
            <div className="service-list">
              {services.map((service) => (
                <div className="service-row" key={service._id}>
                  <div className="service-symbol">S</div>
                  <div className="service-info">
                    <strong>{service.name}</strong>
                    <p>{service.description || "No description provided"}</p>
                    <small>Depends on: {getDependencyNames(service)}</small>
                  </div>
                  <div className="service-actions">
                    <button
                      className="analyse-button"
                      onClick={() => analyseImpact(service._id)}
                    >
                      Simulate failure
                    </button>
                    <button
                      className="delete-button"
                      onClick={() => deleteService(service._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {impact && (
          <section className="panel impact-panel">
            <p className="eyebrow">04 / IMPACT ANALYSIS</p>
            <h3>Failure simulation results</h3>
            <div className="failed-box">
              <span className="failure-dot" />
              <div>
                <small>Simulated failed service</small>
                <strong>{impact.failedService.name}</strong>
              </div>
            </div>

            <div className="impact-grid">
              <div className="impact-column direct">
                <h4>Directly affected</h4>
                {impact.directlyAffected.length === 0 ? (
                  <p className="none">No directly affected services.</p>
                ) : impact.directlyAffected.map((s) => (
                  <div className="impact-item" key={s.id}>{s.name}</div>
                ))}
              </div>

              <div className="impact-column indirect">
                <h4>Indirectly affected</h4>
                {impact.indirectlyAffected.length === 0 ? (
                  <p className="none">No indirectly affected services.</p>
                ) : impact.indirectlyAffected.map((s) => (
                  <div className="impact-item" key={s.id}>{s.name}</div>
                ))}
              </div>
            </div>
          </section>
        )}

        {loading && <p className="loading">Analysing service impact...</p>}

        <footer>
          <strong>ServiceMap</strong>
          <span>Dependency visibility. Better decisions.</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
