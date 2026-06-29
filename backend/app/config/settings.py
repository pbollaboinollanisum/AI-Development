from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    project_name: str = "Paper Trading API"
    environment: str = "development"
    database_url: str = "sqlite+aiosqlite:///./app.db"
    secret_key: str = "replace-this-secret-in-production"

    model_config = SettingsConfigDict(
        env_file="../../.env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

settings = Settings()
