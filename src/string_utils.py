"""String utility functions for text processing."""


def reverse_string(s: str) -> str:
    """Reverse a string."""
    return s[::-1]


def is_palindrome(s: str) -> bool:
    """Check if a string is a palindrome (case-insensitive, ignoring spaces)."""
    cleaned = s.replace(" ", "").lower()
    return cleaned == cleaned[::-1]


def count_vowels(s: str) -> int:
    """Count the number of vowels in a string."""
    vowels = set("aeiouAEIOU")
    return sum(1 for char in s if char in vowels)


def capitalize_words(s: str) -> str:
    """Capitalize the first letter of each word."""
    return " ".join(word.capitalize() for word in s.split())


def truncate(s: str, max_length: int, suffix: str = "...") -> str:
    """Truncate a string to max_length, adding suffix if truncated.

    Raises:
        ValueError: If max_length is less than the length of the suffix.
    """
    if max_length < len(suffix):
        raise ValueError("max_length must be at least as long as the suffix")
    if len(s) <= max_length:
        return s
    return s[: max_length - len(suffix)] + suffix


def count_words(s: str) -> int:
    """Count the number of words in a string."""
    return len(s.split())


def remove_duplicates(s: str) -> str:
    """Remove duplicate characters from a string while preserving order."""
    seen: set[str] = set()
    result = []
    for char in s:
        if char not in seen:
            seen.add(char)
            result.append(char)
    return "".join(result)


def is_anagram(s1: str, s2: str) -> bool:
    """Check if two strings are anagrams of each other (case-insensitive)."""
    cleaned1 = s1.replace(" ", "").lower()
    cleaned2 = s2.replace(" ", "").lower()
    return sorted(cleaned1) == sorted(cleaned2)
