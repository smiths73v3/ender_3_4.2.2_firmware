module.exports = {
    extends: "builds/default_BTT_SKR_MINI_E3_V3_0.js",
    meta: {
        stable_name: "ender_3_BTT_SKR_MINI_E3_V3_0-{{marlin_version}}-base-{{uid}}",
        nightly_name: "ender_3_BTT_SKR_MINI_E3_V3_0-{{current_date}}-base-{{uid}}"
    },
    configuration: {
        enable: [
            ["STRING_CONFIG_H_AUTHOR", "(Dust, valerionew, Ender-3, zisismaras,smiths73v3)"],
            //standard leveling menu helper
            "LCD_BED_TRAMMING",
            "BED_TRAMMING_INCLUDE_CENTER"
        ]
    },
    configuration_adv: {
        enable: [
            //octoprint
            "HOST_ACTION_COMMANDS"
        ]
    }
};
