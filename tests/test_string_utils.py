"""Comprehensive tests for string_utils module."""

import pytest

from src.string_utils import (
    capitalize_words,
    count_vowels,
    count_words,
    is_anagram,
    is_palindrome,
    remove_duplicates,
    reverse_string,
    truncate,
)


def test_reverse_string():
    assert reverse_string("hello") == "olleh"
    assert reverse_string("") == ""
    assert reverse_string("a") == "a"


class TestIsPalindrome:
    def test_palindromes(self):
        assert is_palindrome("racecar") is True
        assert is_palindrome("A man a plan a canal Panama") is True
        assert is_palindrome("Was it a car or a cat I saw") is True

    def test_not_palindromes(self):
        assert is_palindrome("hello") is False
        assert is_palindrome("python") is False


class TestCountVowels:
    def test_counts_vowels(self):
        assert count_vowels("hello") == 2
        assert count_vowels("AEIOU") == 5
        assert count_vowels("rhythm") == 0

    def test_empty_string(self):
        assert count_vowels("") == 0


class TestCapitalizeWords:
    def test_capitalizes_words(self):
        assert capitalize_words("hello world") == "Hello World"
        assert capitalize_words("python is great") == "Python Is Great"

    def test_single_word(self):
        assert capitalize_words("hello") == "Hello"


class TestTruncate:
    def test_truncates_long_string(self):
        assert truncate("hello world", 8) == "hello..."
        assert truncate("abcdefgh", 5) == "ab..."

    def test_no_truncation_needed(self):
        assert truncate("hi", 10) == "hi"

    def test_custom_suffix(self):
        assert truncate("hello world", 9, suffix="~") == "hello wo~"

    def test_max_length_less_than_suffix_raises(self):
        with pytest.raises(ValueError, match="max_length must be at least"):
            truncate("hello", 2, suffix="...")


class TestCountWords:
    def test_counts_words(self):
        assert count_words("hello world") == 2
        assert count_words("one") == 1
        assert count_words("a b c d e") == 5


class TestRemoveDuplicates:
    def test_removes_duplicates(self):
        assert remove_duplicates("hello") == "helo"
        assert remove_duplicates("aabbcc") == "abc"

    def test_no_duplicates(self):
        assert remove_duplicates("abc") == "abc"

    def test_empty_string(self):
        assert remove_duplicates("") == ""


class TestIsAnagram:
    def test_anagrams(self):
        assert is_anagram("listen", "silent") is True
        assert is_anagram("Astronomer", "Moon starer") is True

    def test_not_anagrams(self):
        assert is_anagram("hello", "world") is False
        assert is_anagram("abc", "abcd") is False
