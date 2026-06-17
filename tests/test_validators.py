"""Comprehensive tests for validators module (previously 0% coverage)."""

import pytest

from src.validators import (
    is_strong_password,
    is_valid_date,
    is_valid_email,
    is_valid_ipv4,
    is_valid_phone,
    is_valid_url,
    sanitize_input,
)


class TestIsValidEmail:
    def test_valid_emails(self):
        assert is_valid_email("user@example.com") is True
        assert is_valid_email("name.surname@domain.org") is True
        assert is_valid_email("user+tag@sub.domain.co.uk") is True

    def test_invalid_emails(self):
        assert is_valid_email("") is False
        assert is_valid_email("no-at-sign") is False
        assert is_valid_email("@no-local.com") is False
        assert is_valid_email("user@") is False
        assert is_valid_email("user@.com") is False
        assert is_valid_email("user@domain") is False


class TestIsValidUrl:
    def test_valid_urls(self):
        assert is_valid_url("https://example.com") is True
        assert is_valid_url("http://sub.domain.org/path") is True
        assert is_valid_url("https://example.co.uk/path/to/page") is True

    def test_invalid_urls(self):
        assert is_valid_url("") is False
        assert is_valid_url("ftp://example.com") is False
        assert is_valid_url("not-a-url") is False
        assert is_valid_url("http://") is False


class TestIsValidPhone:
    def test_valid_phones(self):
        assert is_valid_phone("123-456-7890") is True
        assert is_valid_phone("(123) 456-7890") is True
        assert is_valid_phone("+1 123-456-7890") is True
        assert is_valid_phone("123.456.7890") is True

    def test_invalid_phones(self):
        assert is_valid_phone("") is False
        assert is_valid_phone("123") is False
        assert is_valid_phone("abc-def-ghij") is False


class TestIsStrongPassword:
    def test_strong_passwords(self):
        assert is_strong_password("Str0ng!Pass") is True
        assert is_strong_password("C0mpl3x@Password") is True

    def test_too_short(self):
        assert is_strong_password("Sh0r!") is False

    def test_no_uppercase(self):
        assert is_strong_password("nouppercase1!") is False

    def test_no_lowercase(self):
        assert is_strong_password("NOLOWERCASE1!") is False

    def test_no_digit(self):
        assert is_strong_password("NoDigits!!") is False

    def test_no_special_char(self):
        assert is_strong_password("NoSpecial1") is False


class TestIsValidIpv4:
    def test_valid_ips(self):
        assert is_valid_ipv4("192.168.1.1") is True
        assert is_valid_ipv4("0.0.0.0") is True
        assert is_valid_ipv4("255.255.255.255") is True

    def test_invalid_ips(self):
        assert is_valid_ipv4("") is False
        assert is_valid_ipv4("256.1.1.1") is False
        assert is_valid_ipv4("1.2.3") is False
        assert is_valid_ipv4("1.2.3.4.5") is False
        assert is_valid_ipv4("abc.def.ghi.jkl") is False
        assert is_valid_ipv4("01.02.03.04") is False


class TestIsValidDate:
    def test_valid_dates(self):
        assert is_valid_date("2024-01-15") is True
        assert is_valid_date("2024-02-29") is True  # leap year
        assert is_valid_date("2024-12-31") is True

    def test_invalid_dates(self):
        assert is_valid_date("2023-02-29") is False  # not a leap year
        assert is_valid_date("2024-13-01") is False  # invalid month
        assert is_valid_date("2024-01-32") is False  # invalid day
        assert is_valid_date("not-a-date") is False
        assert is_valid_date("2024/01/15") is False

    def test_unsupported_format_raises(self):
        with pytest.raises(ValueError, match="Unsupported format"):
            is_valid_date("01/15/2024", fmt="MM/DD/YYYY")


class TestSanitizeInput:
    def test_removes_dangerous_chars(self):
        result = sanitize_input("<script>alert('xss')</script>")
        assert result == "scriptalert(xss)script"

    def test_strips_whitespace(self):
        assert sanitize_input("  hello  ") == "hello"

    def test_normal_input_unchanged(self):
        assert sanitize_input("normal text") == "normal text"

    def test_removes_quotes_and_slashes(self):
        assert sanitize_input('path/to/"file"') == "pathtofile"
