import { Button } from "@mui/material";

function ImportButton({ onImport }) {
  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (file) {
      onImport(file);
    }

    event.target.value = ""; // Reset the file input after selection
  }

  return (
    <Button variant="contained" component="label">
      Upload Financial File
      <input
        type="file"
        accept=".csv,.xlsx,.xls"
        hidden
        onChange={handleFileChange}
      />
    </Button>
  );
}

export default ImportButton;
