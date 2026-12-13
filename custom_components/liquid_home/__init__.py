"""Liquid Home – Glas-Dashboard als Sidebar-Panel."""
from __future__ import annotations

from pathlib import Path

import voluptuous as vol
from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN, PANEL_URL, STATIC_URL, VERSION


@websocket_api.websocket_command({vol.Required("type"): "liquid_home/get_config"})
@websocket_api.async_response
async def ws_get_config(hass, connection, msg):
    store: Store = hass.data[DOMAIN]["store"]
    connection.send_result(msg["id"], await store.async_load() or {})


@websocket_api.websocket_command(
    {vol.Required("type"): "liquid_home/set_config", vol.Required("config"): dict}
)
@websocket_api.async_response
async def ws_set_config(hass, connection, msg):
    store: Store = hass.data[DOMAIN]["store"]
    await store.async_save(msg["config"])
    connection.send_result(msg["id"], True)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data.setdefault(DOMAIN, {})
    if "store" not in data:
        data["store"] = Store(hass, 1, f"{DOMAIN}.config")
        websocket_api.async_register_command(hass, ws_get_config)
        websocket_api.async_register_command(hass, ws_set_config)
        www = Path(__file__).parent / "www"
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(www), False)]
        )
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="liquid-home-panel",
        frontend_url_path=PANEL_URL,
        module_url=f"{STATIC_URL}/liquid-home.js?v={VERSION}",
        sidebar_title="Liquid Home",
        sidebar_icon="mdi:home-variant",
        require_admin=False,
        config={},
    )
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    frontend.async_remove_panel(hass, PANEL_URL)
    return True
