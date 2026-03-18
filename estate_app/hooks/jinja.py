import frappe
import requests


def property_in_btc(price):
    """
    Convert INR price into BTC using live CoinGecko rate.
    Usage in Jinja:
    {{ property_in_btc(property.grant_total) }}
    """

    if price is None:
        return ""

    btc_in_inr = get_btc_in_inr_cached()
    if not btc_in_inr:
        return "BTC N/A"

    return f"BTC {float(price) / float(btc_in_inr):.8f}"


def get_btc_in_inr_cached():
    """
    Cache BTC-INR for 60 seconds to avoid API rate limit.
    """
    cache_key = "btc_in_inr"

    cached = frappe.cache().get_value(cache_key)
    if cached:
        return float(cached)

    btc_in_inr = fetch_btc_in_inr()
    if not btc_in_inr:
        return None

    frappe.cache().set_value(cache_key, btc_in_inr, expires_in_sec=60)
    frappe.cache().set_value("btc_in_inr_last_good", btc_in_inr)

    return float(btc_in_inr)


def fetch_btc_in_inr():
    url = "https://api.coingecko.com/api/v3/simple/price"
    params = {"ids": "bitcoin", "vs_currencies": "inr"}

    try:
        r = requests.get(url, params=params, timeout=15)

        if r.status_code == 429:
            # Rate limited → use last known value
            last = frappe.cache().get_value("btc_in_inr_last_good")
            return float(last) if last else None

        r.raise_for_status()
        data = r.json()
        return float(data["bitcoin"]["inr"])

    except Exception:
        last = frappe.cache().get_value("btc_in_inr_last_good")
        return float(last) if last else None