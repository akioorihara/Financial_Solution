# Local SQL Server (Docker)

SQL Server 2025 for local development. Run all `docker compose` commands from the folder that contains `compose.yaml`.

## Daily use

1. Open Docker Desktop and wait for the engine to start (or run `open -a Docker`).
2. Start the database:

   ```bash
   docker compose up -d
   docker compose ps
   ```

3. Start the API, from `FinancialBackendApi/FinancialBackendApi`:

   ```bash
   dotnet run --launch-profile http
   ```

4. Start the UI in a second terminal, from `FinancialImportUI`:

   ```bash
   npm run dev
   ```

When you're done, press Ctrl+C in both terminals, then run `docker compose stop`.

## First-time setup

Requires Docker Desktop, the .NET 10 SDK and Node. On Apple Silicon, turn on **Settings → General → Use Rosetta for x86_64/amd64 emulation**. Microsoft doesn't support SQL Server under emulation, so use this for development only.

1. Next to `compose.yaml`, create a `.env` file (never commit it):

   ```
   MSSQL_SA_PASSWORD=<choose-a-strong-password>
   ```

   Use at least 8 characters, mixing upper case, lower case, numbers and symbols.

2. Start the database with `docker compose up -d`.
3. From `FinancialBackendApi/FinancialBackendApi`:

   ```bash
   dotnet user-secrets init
   dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost,1433;Database=Financials;User Id=sa;Password=<your-password>;TrustServerCertificate=True"
   dotnet tool install --global dotnet-ef
   export PATH="$PATH:$HOME/.dotnet/tools"
   dotnet ef database update
   ```

4. Run `npm install` in `FinancialImportUI`.
5. With the API running, load sample data from `FinancialBackendApi/FinancialBackendApi`:

   ```bash
   curl -F "file=@ExampleFiles/bank_transactions.csv" http://localhost:5079/api/File
   ```

## Connect and query

Server `localhost,1433`, SQL login `sa`, your password, database `Financials`, trust the server certificate.

```sql
SELECT * FROM FileHeaders;
SELECT TOP 10 * FROM FileDetails ORDER BY Date;
```

## Troubleshooting

| Problem                               | Fix                                           |
| ------------------------------------- | --------------------------------------------- |
| "Cannot connect to the Docker daemon" | Open Docker Desktop and wait.                 |
| Container exits or login fails        | `docker compose logs sqlserver`               |
| curl can't connect to port 5079       | The API isn't running.                        |
| Port 1433 already in use              | Run `docker ps` and stop the other container. |

## Reset

`docker compose stop` and `docker compose down` keep your data.

**`docker compose down -v` permanently deletes the database.** After using it, run `docker compose up -d` and `dotnet ef database update` again.
