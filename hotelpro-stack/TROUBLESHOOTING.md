# HotelPro — Troubleshooting

## 1) Backend: `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

This means **MongoDB is not running** on your machine. The Node code is fine — Mongo just isn't listening on port 27017.

### Option A — Install MongoDB locally (recommended for development)

1. Download **MongoDB Community Server** for Windows:
   https://www.mongodb.com/try/download/community
2. During install, check **"Install MongoDB as a Service"** (this is the default).
3. After install, verify the service is running:
   - Press `Win + R` → type `services.msc` → Enter
   - Find **MongoDB Server** → status should be **Running**. If not, right-click → **Start**.
4. Test the connection in a new PowerShell:
   ```powershell
   Test-NetConnection 127.0.0.1 -Port 27017
   ```
   `TcpTestSucceeded : True` means Mongo is up.
5. Run the backend again:
   ```powershell
   cd backend-project
   npm run dev
   ```

### Option B — Use MongoDB Atlas (free cloud DB, no install)

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a DB user + allow your IP (or `0.0.0.0/0` for testing).
3. Copy the SRV connection string, e.g.:
   ```
   mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/HotelPro?retryWrites=true&w=majority
   ```
4. Open `backend-project/.env` and replace the `MONGODB_URI` line with that string.
5. `npm run dev` again.

---

## 2) Frontend: `npm error network read ECONNRESET`

This is a **network/proxy issue** with the npm registry — not a bug in the project.

Try these, in order:

```powershell
# 1. Clear cache + retry
npm cache clean --force
npm install

# 2. If you're on a flaky connection, raise timeouts + retries
npm config set fetch-retries 10
npm config set fetch-retry-maxtimeout 120000
npm config set fetch-timeout 600000
npm install

# 3. Switch to HTTP/1.1 (Windows + corporate networks often choke on HTTP/2)
npm config set registry https://registry.npmjs.org/
npm install --no-audit --no-fund --prefer-offline

# 4. Behind a proxy? Set it
npm config set proxy http://YOUR_PROXY:PORT
npm config set https-proxy http://YOUR_PROXY:PORT

# 5. Last resort — use a different package manager
npm install -g pnpm
pnpm install
```

Tip: try installing while connected to a phone hotspot. If it works there, your main network blocks/throttles the npm CDN.

---

## 3) Quick health check

After both services start you should see:
- Backend: `✅ MongoDB connected: HotelPro` and `HotelPro API on http://localhost:5000`
- Frontend: `Local: http://localhost:5173`

Open http://localhost:5173, register an account, log in, and you're in.
