"""A tiny in-memory key/value store with expiry."""
import time

_DATA = {}


def put(key, value, ttl=None):
    _DATA[key] = (value, time.time() + ttl if ttl else None)


def get(key):
    row = _DATA.get(key)
    if not row:
        return None
    value, expires = row
    if expires and time.time() > expires:
        _DATA.pop(key, None)
        return None
    return value


def delete(key):
    _DATA.pop(key, None)
