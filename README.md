"# ReviewRadar Backend

The ReviewRadar backend is a FastAPI sentiment-analysis service with SQLite persistence.

## Run Locally

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r ..\requirements.txt
uvicorn app.main:app --reload
```

API documentation is available at `http://127.0.0.1:8000/docs`.

## Endpoints

- `GET /` — API status
- `GET /health` — API and model health
- `POST /predict` — single review prediction
- `POST /bulk-predict` — bulk review prediction
- `GET /dashboard/stats?range=6M` — dashboard statistics
- `GET /history?limit=50` — saved prediction history

The backend loads `ml/review_sentiment_model.pkl`, initializes `reviewradar.db`, and stores prediction records in SQLite."
