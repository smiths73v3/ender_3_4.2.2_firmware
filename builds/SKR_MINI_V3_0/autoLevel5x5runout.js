module.exports = {
    extends: "builds/SKR_MINI_V3_0/autoLevel5x5.js",
    include: "builds/features/runout.js",
    meta: {
        stable_name: "SKR_MINI_E3_V3_0-{{marlin_version}}-auto_level_5x5_runout-{{uid}}",
        nightly_name: "SKR_MINI_E3_V3_0-{{current_date}}-auto_level_5x5_runout-{{uid}}"
    },
    configuration: {
        enable: [
        ]
    }
};
