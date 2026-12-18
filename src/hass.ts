/** The little of Home Assistant a card needs, so custom-card-helpers isn't a dependency. */

export interface HassEntity {
    entity_id: string;
    state: string;
    attributes: Record<string, unknown>;
    last_changed?: string;
}

/** What the frontend knows of an entity's registry entry: enough to find the entities of the same device. */
export interface EntityRegistryEntry {
    entity_id: string;
    device_id?: string | null;
    platform?: string;
    translation_key?: string | null;
}

/** A device, whose address the Steam integration gives as the player's page on Steam. */
export interface DeviceRegistryEntry {
    configuration_url?: string | null;
}

export interface HomeAssistant {
    states: Record<string, HassEntity | undefined>;
    entities?: Record<string, EntityRegistryEntry | undefined>;
    devices?: Record<string, DeviceRegistryEntry | undefined>;
    language?: string;
    locale?: { language?: string };
    /** An entity's name as Home Assistant composes it from the parts given. Older frontends don't have it. */
    formatEntityName?: (entity: HassEntity, parts: Array<{ type: "entity" | "device" | "area" | "floor" }>) => string;
}

export interface LovelaceCardConfig {
    type: string;
    [key: string]: unknown;
}

export interface ActionConfig {
    action: string;
    [key: string]: unknown;
}
