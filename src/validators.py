"""Input validation utilities."""

import re


def is_valid_email(email: str) -> bool:
    """Check if the given string is a valid email address."""
    pattern = r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
    return bool(re.match(pattern, email))


def is_valid_url(url: str) -> bool:
    """Check if the given string is a valid URL."""
    pattern = r"^https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(/[^\s]*)?$"
    return bool(re.match(pattern, url))


def is_valid_phone(phone: str) -> bool:
    """Check if the given string is a valid phone number (US format)."""
    pattern = r"^\+?1?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$"
    return bool(re.match(pattern, phone))


def is_strong_password(password: str) -> bool:
    """Check if a password meets strength requirements.

    Requirements:
    - At least 8 characters
    - At least one uppercase letter
    - At least one lowercase letter
    - At least one digit
    - At least one special character
    """
    if len(password) < 8:
        return False
    if not re.search(r"[A-Z]", password):
        return False
    if not re.search(r"[a-z]", password):
        return False
    if not re.search(r"\d", password):
        return False
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        return False
    return True


def is_valid_ipv4(ip: str) -> bool:
    """Check if the given string is a valid IPv4 address."""
    parts = ip.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        try:
            num = int(part)
        except ValueError:
            return False
        if num < 0 or num > 255:
            return False
        if part != str(num):
            return False
    return True


def is_valid_date(date_str: str, fmt: str = "YYYY-MM-DD") -> bool:
    """Check if the given string is a valid date in the specified format.

    Supports format: YYYY-MM-DD
    """
    if fmt != "YYYY-MM-DD":
        raise ValueError(f"Unsupported format: {fmt}")
    pattern = r"^\d{4}-\d{2}-\d{2}$"
    if not re.match(pattern, date_str):
        return False
    parts = date_str.split("-")
    year, month, day = int(parts[0]), int(parts[1]), int(parts[2])
    if month < 1 or month > 12:
        return False
    days_in_month = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    if year % 4 == 0 and (year % 100 != 0 or year % 400 == 0):
        days_in_month[1] = 29
    if day < 1 or day > days_in_month[month - 1]:
        return False
    return True


def sanitize_input(s: str) -> str:
    """Sanitize input by removing potentially dangerous characters."""
    dangerous_chars = ["<", ">", "&", '"', "'", "/", "\\"]
    result = s
    for char in dangerous_chars:
        result = result.replace(char, "")
    return result.strip()
