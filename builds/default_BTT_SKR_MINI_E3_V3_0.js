module.exports = {
    board_env: "STM32G0B1RE_btt",
    min_version: "2.1.3",
    meta: {
        stable_name: "ender_3_SKR_M_E3_V3_0-{{marlin_version}}-default-{{uid}}",
        nightly_name: "ender_3_SKR_M_E3_V3_0-{{current_date}}-default-{{uid}}"
    },
    based_on: {
        repo: "https://github.com/MarlinFirmware/Configurations/",
        path: "/config/examples/Creality/Ender-3/BigTreeTech%20SKR%20Mini%20E3%203.0/",
        stable_branch: "release-{{marlin_version}}",
        nightly_branch: "bugfix-2.1.x"
    }
};
