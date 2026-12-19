module.exports = {
    extends: "builds/SKR_MINI_V3_0/base.js",
    include: "builds/features/autoLevel.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-auto_level_7x7-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-auto_level_7x7-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 7]
        ]
    }
};
