"""HTTP-ish wrapper over the store."""
from . import store


def handle(method, key, body=None):
    if method == "GET" and key == "/keys":
        # Return all non-expired keys in lexicographic order
        now = time.time()
        keys = []
        for k, (v, expires) in store._DATA.items():
            if expires is None or now <= expires:
                keys.append(k)
        keys.sort()
        return (200, keys)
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


# Add a helper function to expose the store's internal state for testing
# This is not part of the public API but useful for testing
def _get_all_keys():
    now = time.time()
    keys = []
    for k, (v, expires) in store._DATA.items():
        if expires is None or now <= expires:
            keys.append(k)
    keys.sort()
    return keys
