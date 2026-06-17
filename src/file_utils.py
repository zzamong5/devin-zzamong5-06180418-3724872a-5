"""File utility functions."""

import json
import os
from pathlib import Path


def read_file(filepath: str) -> str:
    """Read and return the contents of a file.

    Raises:
        FileNotFoundError: If the file does not exist.
        PermissionError: If there are permission issues.
    """
    path = Path(filepath)
    if not path.exists():
        raise FileNotFoundError(f"File not found: {filepath}")
    return path.read_text()


def write_file(filepath: str, content: str) -> None:
    """Write content to a file, creating directories if needed."""
    path = Path(filepath)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content)


def get_file_extension(filepath: str) -> str:
    """Return the file extension (without the dot)."""
    return Path(filepath).suffix.lstrip(".")


def get_file_size(filepath: str) -> int:
    """Return the file size in bytes.

    Raises:
        FileNotFoundError: If the file does not exist.
    """
    path = Path(filepath)
    if not path.exists():
        raise FileNotFoundError(f"File not found: {filepath}")
    return path.stat().st_size


def list_files(directory: str, extension: str | None = None) -> list[str]:
    """List files in a directory, optionally filtering by extension.

    Raises:
        NotADirectoryError: If the path is not a directory.
    """
    path = Path(directory)
    if not path.is_dir():
        raise NotADirectoryError(f"Not a directory: {directory}")
    if extension:
        return [
            f.name
            for f in path.iterdir()
            if f.is_file() and f.suffix == f".{extension}"
        ]
    return [f.name for f in path.iterdir() if f.is_file()]


def read_json(filepath: str) -> dict:
    """Read and parse a JSON file.

    Raises:
        FileNotFoundError: If the file does not exist.
        json.JSONDecodeError: If the file is not valid JSON.
    """
    content = read_file(filepath)
    return json.loads(content)


def write_json(filepath: str, data: dict, indent: int = 2) -> None:
    """Write data to a JSON file."""
    content = json.dumps(data, indent=indent)
    write_file(filepath, content)


def ensure_directory(directory: str) -> None:
    """Create a directory and all parent directories if they don't exist."""
    os.makedirs(directory, exist_ok=True)


def file_exists(filepath: str) -> bool:
    """Check if a file exists."""
    return Path(filepath).exists()
