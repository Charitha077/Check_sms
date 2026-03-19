from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.status import HTTP_400_BAD_REQUEST, HTTP_500_INTERNAL_SERVER_ERROR
import os


def _get_allowed_origins():
    raw_origins = os.environ.get("CORS_ALLOWED_ORIGINS", "")
    if raw_origins.strip():
        return [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

    return [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://localhost:5173",
        "https://127.0.0.1:5173",
    ]


def cors_headers(request: Request):
    origin = request.headers.get("origin", "")
    allowed_origins = _get_allowed_origins()

    headers = {
        "Access-Control-Allow-Credentials": "true",
        "Vary": "Origin",
    }

    if origin and origin in allowed_origins:
        headers["Access-Control-Allow-Origin"] = origin
    elif allowed_origins:
        headers["Access-Control-Allow-Origin"] = allowed_origins[0]

    return headers

def init_exception_handlers(app):

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError):
        return JSONResponse(
            status_code=HTTP_400_BAD_REQUEST,
            headers=cors_headers(request),
            content={
                "success": False,
                "statusCode": HTTP_400_BAD_REQUEST,
                "message": "Invalid request data",
                "errors": exc.errors()
            }
        )

    @app.exception_handler(HTTPException)
    async def http_exception_handler(request: Request, exc: HTTPException):
        return JSONResponse(
            status_code=exc.status_code,
            headers=cors_headers(request),
            content={
                "success": False,
                "statusCode": exc.status_code,
                "message": exc.detail
            }
        )

    @app.exception_handler(Exception)
    async def global_exception_handler(request: Request, exc: Exception):
        return JSONResponse(
            status_code=HTTP_500_INTERNAL_SERVER_ERROR,
            headers=cors_headers(request),
            content={
                "success": False,
                "statusCode": HTTP_500_INTERNAL_SERVER_ERROR,
                "message": "Internal Server Error"
            }
        )
