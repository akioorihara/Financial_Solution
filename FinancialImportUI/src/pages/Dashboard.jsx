import { useState } from "react";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import ImportButton from "../components/ImportButton";
import "./Dashboard.css";
import { uploadFile } from "../services/importService";

function Dashboard() {
  const [message, setMessage] = useState("");

  async function handleImport(file) {
    setMessage("Uploading file...");

    try {
      await uploadFile(file);
      setMessage("File uploaded successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <>
      <Navbar />

      <main className="dashboard">
        <header className="dashboard-heading">
          <h1>Welcome to the Import Dashboard</h1>
          <p>Streamline your financial data imports and validation.</p>

          <div className="import-section">
            <ImportButton onImport={handleImport} />
          </div>

          {message && <p role="status">{message}</p>}
        </header>

        <section className="summary-grid">
          <SummaryCard title="Total Imports" value={205} color="#2563eb" />
          <SummaryCard title="Validated" value={200} color="#0d9488" />
          <SummaryCard title="Failed" value={5} color="#dc5050" />
          <SummaryCard title="Records Processed" value={120} color="#3730a3" />
        </section>

        <section>
          <h2>Recent Database Imports</h2>
        </section>
      </main>
    </>
  );
}

export default Dashboard;
