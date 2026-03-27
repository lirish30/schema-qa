from fastapi import Depends, HTTPException, status
from fastapi.security.api_key import APIKeyHeader
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.api_key import ApiKey
from app.models.workspace import Workspace
import hashlib

API_KEY_NAME = "X-API-Key"
api_key_header = APIKeyHeader(name=API_KEY_NAME, auto_error=True)

def verify_api_key(api_key: str, db: Session) -> Workspace:
    # Hash the incoming key to compare with the DB
    hashed_key = hashlib.sha256(api_key.encode()).hexdigest()
    
    db_api_key = db.query(ApiKey).filter(ApiKey.hashed_key == hashed_key, ApiKey.is_active == True).first()
    if not db_api_key:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="Could not validate API KEY"
        )
    
    workspace = db_api_key.workspace
    if not workspace or not workspace.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN, detail="Workspace is inactive"
        )
        
    return workspace

def get_current_workspace(
    api_key: str = Depends(api_key_header),
    db: Session = Depends(get_db)
) -> Workspace:
    return verify_api_key(api_key, db)
