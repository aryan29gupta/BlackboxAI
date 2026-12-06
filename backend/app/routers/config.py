from fastapi import APIRouter
from app.models.schemas import ConfigResponse
from app.services.data_loader import DATA_DIR

router = APIRouter()

@router.get("/config", response_model=ConfigResponse)
def config():
    return ConfigResponse(app_name="BlackBox", frontend_origin="http://localhost:5173", data_dir=str(DATA_DIR))