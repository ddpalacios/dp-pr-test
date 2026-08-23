import sys
sys.path.insert(0, "src")
from temperature import c_to_f, f_to_c, describe


def test_c_to_f():
    assert c_to_f(0) == 32
    assert c_to_f(100) == 212


def test_f_to_c():
    assert round(f_to_c(212), 6) == 100


def test_describe():
    assert describe(-5) == "freezing"
    assert describe(20) == "mild"


def test_kelvin_if_present():
    """If a kelvin converter exists it must be correct."""
    import temperature
    if hasattr(temperature, "c_to_k"):
        assert round(temperature.c_to_k(0), 6) == 273.15
        assert round(temperature.c_to_k(-273.15), 6) == 0
