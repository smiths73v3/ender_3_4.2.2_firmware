module.exports = {
    extends: "builds/SKR_MINI_V3_0/baseLin.js",
    include: "builds/features/manualBedMesh.js",
    meta: {
        stable_name: "SKR_MINI_E3_V3_0-{{marlin_version}}-manual_mesh_7x7_lin-{{uid}}",
        nightly_name: "SKR_MINI_E3_V3_0-{{current_date}}-manual_mesh_7x7_lin-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 7]
        ]
    }
};
