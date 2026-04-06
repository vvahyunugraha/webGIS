import { useEffect } from "react";
// leaflet
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
// leaflet draw
import { ATRIBUTE_NAME, GOOGLE_STREET_MAP, OPEN_STREET_MAP, SATELLITE_MAP } from "@/Constants/basemap";
import 'leaflet-draw/dist/leaflet.draw';
import 'leaflet-draw/dist/leaflet.draw.css';

const useMapDetail = ({ location, polygon, polyline, popUpContent }) => {
    useEffect(() => {
        const GOOGLE_HYBRID_MAP = L.tileLayer('http://{s}.google.com/vt?lyrs=s,h&x={x}&y={y}&z={z}', {
            attribution: ATRIBUTE_NAME,
            subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            maxZoom: 20
        });

        const coorBali = [-8.198517680287658, 115.10051848149178];

        const map = L.map('maps', {
            layers: [GOOGLE_HYBRID_MAP],
            center: location ?? coorBali,
            zoom: 18,
            // minZoom: ,
            zoomControl: false
        });

        const baseMaps = {
            "OpenStreetMap": OPEN_STREET_MAP,
            "Google Street": GOOGLE_STREET_MAP,
            "Google Satelite": SATELLITE_MAP,
            "Google Hibrid": GOOGLE_HYBRID_MAP
        };

        L.control.layers(baseMaps).addTo(map);

        // Custom zoom control
        const customZoomControl = L.control.zoom({
            position: 'bottomright'
        });
        // Add the custom zoom control to the map
        map.addControl(customZoomControl);

        // location (Point)
        if (location) {
            const markerLayer = L.marker(location ?? coorBali)
                .bindPopup(popUpContent);

            markerLayer.addTo(map);
            markerLayer.openPopup();

            // center map ke location
            map.setView(location ?? coorBali, 18);
        }

        // polygon (GeoJSON)
        if (polygon) {
            const polygonLayer = L.geoJSON(polygon, {
                onEachFeature: function (feature, layer) {
                    layer.bindPopup(popUpContent);
                }
            });

            polygonLayer.addTo(map);
            polygonLayer.openPopup();

            // center map ke polygon
            map.fitBounds(polygonLayer.getBounds());
        }

        // polyline (GeoJSON)
        if (polyline) {
            const polylineLayer = L.geoJSON(polyline, {
                onEachFeature: function (feature, layer) {
                    layer.bindPopup(popUpContent);
                }
            });

            polylineLayer.addTo(map);
            polylineLayer.openPopup();

            // center map ke polyline
            map.fitBounds(polylineLayer.getBounds());
        }
    }, []);
};

export default useMapDetail;