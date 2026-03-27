from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Schema QA and Monitoring API"
    API_V1_STR: str = "/v1"
    
    DB_URI: str = "postgresql://schema_qa:password@localhost:5432/schema_qa_db"
    REDIS_URI: str = "redis://localhost:6379/0"
    
    ENVIRONMENT: str = "development"
    
    # Secret for hashing API keys and general crypto
    SECRET_KEY: str = "super_secret_key_for_mvp"
    
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding='utf-8')

settings = Settings()
