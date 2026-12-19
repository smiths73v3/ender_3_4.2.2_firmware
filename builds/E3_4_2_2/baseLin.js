module.exports = {
    extends: "builds/E3_4_2_2/base.js",
    include: "builds/features/linearAdvance.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-base_lin-{{uid}}",
        nightly_name: "{{board_name}}-{{marlin_version}}-base_lin-{{uid}}"
    }
};
