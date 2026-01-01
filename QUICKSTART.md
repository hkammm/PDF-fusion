# Quick Reference Card

## Start the App

```bash
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

---

## Key Files

| File | Purpose |
|------|---------|
| `server-esm.mjs` | Backend server (Express) |
| `api.ts` | Frontend API client |
| `types.ts` | TypeScript interfaces |
| `.env` | Configuration variables |

---

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/health` | Server health check |
| GET | `/pdfs` | List all PDFs |
| POST | `/upload` | Upload PDF files |
| DELETE | `/pdfs/:id` | Delete a PDF |
| POST | `/merge` | Merge PDFs with separators |
| GET | `/download/:filename` | Download file |

---

## npm Commands

```bash
npm run dev          # Start everything
npm run server       # Backend only
npm run client       # Frontend only
npm run build        # Production build
npm run type-check   # Type checking
```

---

## Environment (.env)

```env
PORT=3001
CORS_ORIGIN=http://localhost:3000
API_TIMEOUT=30000
MAX_FILE_SIZE=52428800
```

---

## File Structure

```
uploads/            ← Auto-created, stores PDFs
dist/              ← Generated on build
node_modules/      ← Dependencies
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port in use | Change PORT in `.env` |
| CORS error | Check CORS_ORIGIN in `.env` |
| Server won't start | Run `npm install` |
| Type errors | Run `npm run type-check` |

---

## Docker

```bash
docker-compose up    # Start with Docker
docker-compose down  # Stop containers
```

---

## Production

```bash
npm run build        # Build frontend
npm start            # Start production server
```

Set production `.env`:
```env
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
```

---

See `SETUP.md` for detailed documentation.
