# extensions/cors.py
from fastapi.middleware.cors import CORSMiddleware


def _get_allowed_origins():
    import os

    raw_origins = os.environ.get("CORS_ALLOWED_ORIGINS", "")
    if raw_origins.strip():
        return [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

    # Default local dev origins for both HTTP and HTTPS vite setups.
    return [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://localhost:5173",
        "https://127.0.0.1:5173",
    ]

def init_cors(app):
    import os
    ENV = os.environ.get("ENV", "development")
    allow_origins = _get_allowed_origins()
    if ENV == "production":
        app.add_middleware(
            CORSMiddleware,
            allow_origins=allow_origins,
            allow_credentials=True,
            allow_methods=["GET", "POST", "PUT", "DELETE"],
            allow_headers=["Authorization", "Content-Type"],
        )
    else:
        app.add_middleware(
            CORSMiddleware,
            allow_origins=allow_origins,
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )
