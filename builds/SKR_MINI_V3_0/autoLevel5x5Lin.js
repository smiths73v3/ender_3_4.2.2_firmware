module.exports = {
    extends: "builds/SKR_MINI_V3_0/baseLin.js",
    include: "builds/features/autoLevel.js",
    meta: {
        stable_name: "SKR_MINI_E3_V3_0-{{marlin_version}}-auto_level_5x5_lin-{{uid}}",
        nightly_name: "SKR_MINI_E3_V3_0-{{current_date}}-auto_level_5x5_lin-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 5]
        ]
    }
};
