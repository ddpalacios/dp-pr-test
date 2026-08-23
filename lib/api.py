"""HTTP-ish wrapper over the store."""
from . import store


def handle(method, key, body=None):
    if method == "GET":
        v = store.get(key)
        return (404, None) if v is None else (200, v)
    if method == "PUT":
        store.put(key, body)
        return (204, None)
    if method == "DELETE":
        store.delete(key)
        return (204, None)
    return (405, None)
