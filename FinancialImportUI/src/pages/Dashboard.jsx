import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import ImportButton from "../components/ImportButton";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="dashboard">
        <header className="dashboard-heading">
          <h1>Welcome to the Import Dashboard</h1>
          <p>Streamline your financial data imports and validation.</p>
        </header>

        <div className="import-section">
          <ImportButton />
        </div>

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
