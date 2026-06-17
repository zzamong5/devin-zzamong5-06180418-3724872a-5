"""Comprehensive tests for the calculator module."""

import pytest

from src.calculator import add, divide, factorial, modulo, multiply, power, subtract


def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    assert add(0, 0) == 0


def test_subtract():
    assert subtract(5, 3) == 2
    assert subtract(0, 5) == -5


def test_multiply():
    assert multiply(3, 4) == 12
    assert multiply(0, 5) == 0
    assert multiply(-2, 3) == -6


def test_divide():
    assert divide(10, 2) == 5
    assert divide(7, 2) == 3.5


def test_divide_by_zero():
    with pytest.raises(ValueError, match="Cannot divide by zero"):
        divide(10, 0)


def test_power():
    assert power(2, 3) == 8
    assert power(5, 0) == 1
    assert power(3, 2) == 9
    assert power(2, -1) == 0.5


def test_modulo():
    assert modulo(10, 3) == 1
    assert modulo(15, 5) == 0
    assert modulo(7, 2) == 1


def test_modulo_by_zero():
    with pytest.raises(ValueError, match="Cannot compute modulo with zero divisor"):
        modulo(10, 0)


def test_factorial():
    assert factorial(0) == 1
    assert factorial(1) == 1
    assert factorial(5) == 120
    assert factorial(10) == 3628800


def test_factorial_negative_raises():
    with pytest.raises(ValueError, match="not defined for negative numbers"):
        factorial(-1)


def test_factorial_non_integer_raises():
    with pytest.raises(TypeError, match="only defined for integers"):
        factorial(3.5)
