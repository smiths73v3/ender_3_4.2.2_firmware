module.exports = {
    extends: "builds/E3_4_2_2/autoLevel5x5.js",
    include: "builds/features/runout.js",
    meta: {
        stable_name: "ender_3_4.2.2-{{marlin_version}}-auto_level_5x5_runout-{{uid}}",
        nightly_name: "ender_3_4.2.2-{{current_date}}-auto_level_5x5_runout-{{uid}}"
    },
    configuration: {
        enable: [
        ]
    }
};
