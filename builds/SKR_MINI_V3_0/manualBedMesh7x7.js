module.exports = {
    extends: "builds/SKR_MINI_V3_0/base.js",
    include: "builds/features/manualBedMesh.js",
    meta: {
        stable_name: "{{board_name}}-{{marlin_version}}-manual_mesh_7x7-{{uid}}",
        nightly_name: "{{board_name}}-{{current_date}}-manual_mesh_7x7-{{uid}}"
    },
    configuration: {
        enable: [
            ["GRID_MAX_POINTS_X", 7]
        ]
    }
};
