module.exports = {
    extends: "builds/base_BTT_SKR_MINI_E3_V3_0.js",
    include: "builds/features/autoLevel.js",
    meta: {
        stable_name: "ender_3_BTT_SKR_MINI_E3_V3_0-{{marlin_version}}-auto_level_5x5-{{uid}}",
        nightly_name: "ender_3_BTT_SKR_MINI_E3_V3_0-{{current_date}}-auto_level_5x5-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 5]
        ]
    }
};
