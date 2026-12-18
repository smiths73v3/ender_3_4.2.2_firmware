module.exports = {
    board_env: "STM32F103RE_creality",
    board_name: "E3_4.2.2",
    min_version: "2.1.3",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-default-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-default-{{uid}}"
    },
    based_on: {
        repo: "https://github.com/MarlinFirmware/Configurations/",
        path: "/config/examples/Creality/Ender-3/CrealityV422/",
        stable_branch: "release-{{marlin_version}}",
        nightly_branch: "bugfix-2.1.x"
    }
};
