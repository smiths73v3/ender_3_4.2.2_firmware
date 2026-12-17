module.exports = {
    extends: "builds/SKR_MINI_V3_0/base.js",
    include: "builds/features/linearAdvance.js",
    meta: {
        stable_name: "SKR_MINI_E3_V3_0-{{marlin_version}}-base_lin-{{uid}}",
        nightly_name: "SKR_MINI_E3_V3_0-{{current_date}}-base_lin-{{uid}}"
    }
};
