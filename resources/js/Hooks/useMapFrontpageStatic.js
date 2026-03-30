import { useEffect } from "react";
import L from "leaflet";

import "leaflet/dist/leaflet.css";

import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";

import "leaflet.heat";

import "leaflet-draw/dist/leaflet.draw";
import "leaflet-draw/dist/leaflet.draw.css";

import {
    GOOGLE_HYBRID_MAP,
    GOOGLE_STREET_MAP,
    OPEN_STREET_MAP,
    SATELLITE_MAP,
    OPEN_TOPO_MAP,
    ESRI_SATELLITE,
    ESRI_WORLD_STREET_MAP,
    CARTO_LIGHT,
    CARTO_DARK
} from "@/Constants/basemap";

const useMapFrontpageStatic = () => {
    useEffect(() => {

        const coorBali = [-8.198517680287658, 115.10051848149178];

        const map = L.map("maps", {
            center: coorBali,
            zoom: 10,
            layers: [GOOGLE_HYBRID_MAP]
        });

        /*
        =========================
        BASEMAP
        =========================
        */
        const baseMaps = {
            OpenStreetMap: OPEN_STREET_MAP,
            "Google Street": GOOGLE_STREET_MAP,
            Satellite: SATELLITE_MAP,
            Hybrid: GOOGLE_HYBRID_MAP,
            Topo: OPEN_TOPO_MAP,
            "ESRI Satellite": ESRI_SATELLITE,
            "ESRI Street": ESRI_WORLD_STREET_MAP,
            "Carto Light": CARTO_LIGHT,
            "Carto Dark": CARTO_DARK
        };

        /*
        =========================
        VECTOR LAYER
        =========================
        */

        // ✅ MARKER DENGAN LABEL BERBEDA
        const markerLayer = L.layerGroup();

        const locations = [
    { lat: -8.65739106495574, lng: 115.21432226034652, label: "Kota Denpasar" },

    { lat: -8.640796865697318, lng: 115.14851388529293, label: "Kabupaten Badung" },

    { lat: -8.53725595082638, lng: 115.32673831357437, label: "Kabupaten Gianyar" },

    { lat: -8.541532724503211, lng: 115.12087836816326, label: "Kabupaten Tabanan" },

    { lat: -8.453790368827892, lng: 115.35506743927044, label: "Kabupaten Bangli" },

    { lat: -8.544370335338607, lng: 115.40268280692041, label: "Kabupaten Klungkung" },

    { lat: -8.450267521075206, lng: 115.60910557522963, label: "Kabupaten Karangasem" },

    { lat: -8.122222, lng: 115.078667, label: "Kabupaten Buleleng" },

    { lat: -8.357419468264707, lng: 114.6245960387015, label: "Kabupaten Jembrana" }
];

        locations.forEach(loc => {
            L.marker([loc.lat, loc.lng])
                .bindPopup(`<b>${loc.label}</b>`)
                .bindTooltip(loc.label, { permanent: true })
                .addTo(markerLayer);
        });

        // ✅ CUSTOM ICON (TETAP ADA)
        const markerLayerCustom = L.layerGroup();

        const customIcon = L.icon({
            iconUrl: '/assets/assets/icons/markers/location-pin.png',
            iconSize: [40, 47],
            iconAnchor: [16, 32],
            popupAnchor: [3, -20]
        });

        L.marker([-8.62, 115.28])
            .setIcon(customIcon)
            .bindPopup("Marker Custom Icon")
            .bindTooltip("Custom Marker", { permanent: true })
            .addTo(markerLayerCustom);

        // CircleMarker
        const circleMarkerLayer = L.layerGroup();
        L.circleMarker([-8.6, 115.3], { radius: 8 })
            .bindPopup("Circle Marker")
            .addTo(circleMarkerLayer);

        // Polyline
        const polylineLayer = L.layerGroup();
        L.polyline([
            [-8.55, 115.25],
            [-8.50, 115.30],
            [-8.45, 115.27]
        ])
            .bindPopup("Polyline Route")
            .addTo(polylineLayer);

        // Polygon
        const polygonLayer = L.layerGroup();
        L.polygon([
            [-8.45, 115.15],
            [-8.40, 115.20],
            [-8.42, 115.25]
        ])
            .bindPopup("Polygon Area")
            .addTo(polygonLayer);

        // Rectangle
        const rectangleLayer = L.layerGroup();
        L.rectangle([
            [-8.35, 115.10],
            [-8.30, 115.20]
        ])
            .bindPopup("Rectangle Area")
            .addTo(rectangleLayer);

        // Circle
        const circleLayer = L.layerGroup();
        L.circle([-8.25, 115.25], { radius: 5000 })
            .bindPopup("Circle Radius")
            .addTo(circleLayer);

        /*
        =========================
        GEOJSON
        =========================
        */
        const geojsonData = {
            type: "FeatureCollection",
            features: [
                {
                    type: "Feature",
                    properties: { name: "GeoJSON Point" },
                    geometry: {
                        type: "Point",
                        coordinates: [115.3, -8.3]
                    }
                }
            ]
        };

        const geoJsonLayer = L.geoJSON(geojsonData, {
            onEachFeature: (feature, layer) => {
                layer.bindPopup(feature.properties.name);
            }
        });

        /*
        =========================
        GROUP
        =========================
        */
        const layerGroup = L.layerGroup([
            L.marker([-8.33, 115.35]).bindPopup("Layer Group 1"),
            L.marker([-8.31, 115.32]).bindPopup("Layer Group 2"),
        ]);

        const featureGroup = L.featureGroup([
            L.marker([-8.28, 115.30]).bindPopup("Feature Group 1"),
            L.marker([-8.26, 115.33]).bindPopup("Feature Group 2"),
        ]);

        /*
        =========================
        RASTER
        =========================
        */
        const imageLayer = L.imageOverlay(
            "https://upload.wikimedia.org/wikipedia/commons/3/3c/Shaki_waterfall.jpg",
            [
                [-8.50, 115.00],
                [-8.20, 115.40]
            ]
        ).bindPopup("Image Overlay");

        /*
        =========================
        PLUGIN
        =========================
        */
        const markerCluster = L.markerClusterGroup();

        locations.forEach((loc, i) => {
            L.marker([loc.lat, loc.lng])
                .bindPopup(`Cluster ${loc.label}`)
                .addTo(markerCluster);
        });

        const heatLayer = L.heatLayer(
            locations.map(l => [l.lat, l.lng, 1]),
            { radius: 50 }
        );

        /*
        =========================
        DRAW
        =========================
        */
        const drawnItems = new L.FeatureGroup();
        map.addLayer(drawnItems);

        const drawControl = new L.Control.Draw({
            edit: { featureGroup: drawnItems },
            draw: {
                polygon: true,
                polyline: true,
                rectangle: true,
                circle: true,
                marker: true,
                circlemarker: true,
            }
        });

        map.addControl(drawControl);

        map.on("draw:created", (e) => {
            const layer = e.layer;
            layer.bindPopup("Layer baru dibuat");
            drawnItems.addLayer(layer);
        });

        /*
        =========================
        OVERLAY CONTROL
        =========================
        */
        const overlayMaps = {
            "Marker Kabupaten": markerLayer,
            "Marker Custom": markerLayerCustom,
            CircleMarker: circleMarkerLayer,
            Polyline: polylineLayer,
            Polygon: polygonLayer,
            Rectangle: rectangleLayer,
            Circle: circleLayer,
            GeoJSON: geoJsonLayer,
            LayerGroup: layerGroup,
            FeatureGroup: featureGroup,
            ImageOverlay: imageLayer,
            MarkerCluster: markerCluster,
            Heatmap: heatLayer
        };

        L.control.layers(baseMaps, overlayMaps).addTo(map);

        return () => {
            map.remove();
        };

    }, []);
};

export default useMapFrontpageStatic;