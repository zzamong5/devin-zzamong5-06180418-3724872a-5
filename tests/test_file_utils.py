"""Comprehensive tests for file_utils module (previously 0% coverage)."""

import json
import os

import pytest

from src.file_utils import (
    ensure_directory,
    file_exists,
    get_file_extension,
    get_file_size,
    list_files,
    read_file,
    read_json,
    write_file,
    write_json,
)


class TestReadFile:
    def test_read_existing_file(self, tmp_path):
        f = tmp_path / "test.txt"
        f.write_text("hello world")
        assert read_file(str(f)) == "hello world"

    def test_read_nonexistent_file_raises(self):
        with pytest.raises(FileNotFoundError):
            read_file("/nonexistent/path/file.txt")


class TestWriteFile:
    def test_write_creates_file(self, tmp_path):
        filepath = str(tmp_path / "output.txt")
        write_file(filepath, "test content")
        assert open(filepath).read() == "test content"

    def test_write_creates_directories(self, tmp_path):
        filepath = str(tmp_path / "sub" / "dir" / "file.txt")
        write_file(filepath, "nested")
        assert open(filepath).read() == "nested"


class TestGetFileExtension:
    def test_common_extensions(self):
        assert get_file_extension("file.py") == "py"
        assert get_file_extension("archive.tar.gz") == "gz"
        assert get_file_extension("document.pdf") == "pdf"

    def test_no_extension(self):
        assert get_file_extension("Makefile") == ""


class TestGetFileSize:
    def test_returns_correct_size(self, tmp_path):
        f = tmp_path / "sized.txt"
        f.write_text("12345")
        assert get_file_size(str(f)) == 5

    def test_nonexistent_file_raises(self):
        with pytest.raises(FileNotFoundError):
            get_file_size("/nonexistent/file.txt")


class TestListFiles:
    def test_list_all_files(self, tmp_path):
        (tmp_path / "a.txt").write_text("a")
        (tmp_path / "b.py").write_text("b")
        (tmp_path / "subdir").mkdir()
        files = list_files(str(tmp_path))
        assert sorted(files) == ["a.txt", "b.py"]

    def test_filter_by_extension(self, tmp_path):
        (tmp_path / "a.txt").write_text("a")
        (tmp_path / "b.py").write_text("b")
        (tmp_path / "c.txt").write_text("c")
        files = list_files(str(tmp_path), extension="txt")
        assert sorted(files) == ["a.txt", "c.txt"]

    def test_not_a_directory_raises(self, tmp_path):
        f = tmp_path / "file.txt"
        f.write_text("x")
        with pytest.raises(NotADirectoryError):
            list_files(str(f))


class TestReadJson:
    def test_read_valid_json(self, tmp_path):
        f = tmp_path / "data.json"
        f.write_text('{"key": "value", "num": 42}')
        data = read_json(str(f))
        assert data == {"key": "value", "num": 42}

    def test_read_invalid_json_raises(self, tmp_path):
        f = tmp_path / "bad.json"
        f.write_text("not valid json")
        with pytest.raises(json.JSONDecodeError):
            read_json(str(f))

    def test_read_nonexistent_json_raises(self):
        with pytest.raises(FileNotFoundError):
            read_json("/nonexistent/data.json")


class TestWriteJson:
    def test_write_json(self, tmp_path):
        filepath = str(tmp_path / "output.json")
        write_json(filepath, {"name": "test", "value": 123})
        with open(filepath) as f:
            data = json.load(f)
        assert data == {"name": "test", "value": 123}


class TestEnsureDirectory:
    def test_creates_nested_directories(self, tmp_path):
        path = str(tmp_path / "a" / "b" / "c")
        ensure_directory(path)
        assert os.path.isdir(path)

    def test_existing_directory_no_error(self, tmp_path):
        ensure_directory(str(tmp_path))


class TestFileExists:
    def test_existing_file(self, tmp_path):
        f = tmp_path / "exists.txt"
        f.write_text("yes")
        assert file_exists(str(f)) is True

    def test_nonexistent_file(self):
        assert file_exists("/nonexistent/file.txt") is False
