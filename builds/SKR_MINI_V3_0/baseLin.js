module.exports = {
    extends: "builds/SKR_MINI_V3_0/base.js",
    include: "builds/features/linearAdvance.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-base_lin-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-base_lin-{{uid}}"
    }
};
