var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_kumisitye_1 = new ol.format.GeoJSON();
var features_kumisitye_1 = format_kumisitye_1.readFeatures(json_kumisitye_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisitye_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisitye_1.addFeatures(features_kumisitye_1);
var lyr_kumisitye_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisitye_1, 
                style: style_kumisitye_1,
                popuplayertitle: 'kumisi — tye',
                interactive: true,
                title: '<img src="styles/legend/kumisitye_1.png" /> kumisi — tye'
            });
var format_gardabani_osm_water_reprojected_utm_2 = new ol.format.GeoJSON();
var features_gardabani_osm_water_reprojected_utm_2 = format_gardabani_osm_water_reprojected_utm_2.readFeatures(json_gardabani_osm_water_reprojected_utm_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gardabani_osm_water_reprojected_utm_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gardabani_osm_water_reprojected_utm_2.addFeatures(features_gardabani_osm_water_reprojected_utm_2);
var lyr_gardabani_osm_water_reprojected_utm_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gardabani_osm_water_reprojected_utm_2, 
                style: style_gardabani_osm_water_reprojected_utm_2,
                popuplayertitle: 'gardabani_osm_water_reprojected_utm',
                interactive: true,
                title: '<img src="styles/legend/gardabani_osm_water_reprojected_utm_2.png" /> gardabani_osm_water_reprojected_utm'
            });
var format_kumisigza_3 = new ol.format.GeoJSON();
var features_kumisigza_3 = format_kumisigza_3.readFeatures(json_kumisigza_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisigza_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisigza_3.addFeatures(features_kumisigza_3);
var lyr_kumisigza_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisigza_3, 
                style: style_kumisigza_3,
                popuplayertitle: 'kumisi — gza',
                interactive: true,
    title: 'kumisi — gza<br />\
    <img src="styles/legend/kumisigza_3_0.png" /> gruntis gza<br />\
    <img src="styles/legend/kumisigza_3_1.png" /> meorexarisxovani gza<br />\
    <img src="styles/legend/kumisigza_3_2.png" /> mtavari gza<br />\
    <img src="styles/legend/kumisigza_3_3.png" /> soflis mtavari gza<br />\
    <img src="styles/legend/kumisigza_3_4.png" /> <br />' });
var format_kumisiattraction_GPS_4 = new ol.format.GeoJSON();
var features_kumisiattraction_GPS_4 = format_kumisiattraction_GPS_4.readFeatures(json_kumisiattraction_GPS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisiattraction_GPS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisiattraction_GPS_4.addFeatures(features_kumisiattraction_GPS_4);
var lyr_kumisiattraction_GPS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisiattraction_GPS_4, 
                style: style_kumisiattraction_GPS_4,
                popuplayertitle: 'kumisi — attraction_GPS',
                interactive: true,
                title: '<img src="styles/legend/kumisiattraction_GPS_4.png" /> kumisi — attraction_GPS'
            });
var format_kumisibankebi_GPS_5 = new ol.format.GeoJSON();
var features_kumisibankebi_GPS_5 = format_kumisibankebi_GPS_5.readFeatures(json_kumisibankebi_GPS_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisibankebi_GPS_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisibankebi_GPS_5.addFeatures(features_kumisibankebi_GPS_5);
var lyr_kumisibankebi_GPS_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisibankebi_GPS_5, 
                style: style_kumisibankebi_GPS_5,
                popuplayertitle: 'kumisi — bankebi_GPS',
                interactive: true,
                title: '<img src="styles/legend/kumisibankebi_GPS_5.png" /> kumisi — bankebi_GPS'
            });
var format_kumisiosm_attraction_6 = new ol.format.GeoJSON();
var features_kumisiosm_attraction_6 = format_kumisiosm_attraction_6.readFeatures(json_kumisiosm_attraction_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisiosm_attraction_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisiosm_attraction_6.addFeatures(features_kumisiosm_attraction_6);
var lyr_kumisiosm_attraction_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisiosm_attraction_6, 
                style: style_kumisiosm_attraction_6,
                popuplayertitle: 'kumisi — osm_attraction',
                interactive: true,
                title: '<img src="styles/legend/kumisiosm_attraction_6.png" /> kumisi — osm_attraction'
            });
var format_kumisiosm_bank_7 = new ol.format.GeoJSON();
var features_kumisiosm_bank_7 = format_kumisiosm_bank_7.readFeatures(json_kumisiosm_bank_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisiosm_bank_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisiosm_bank_7.addFeatures(features_kumisiosm_bank_7);
var lyr_kumisiosm_bank_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisiosm_bank_7, 
                style: style_kumisiosm_bank_7,
                popuplayertitle: 'kumisi — osm_bank',
                interactive: true,
                title: '<img src="styles/legend/kumisiosm_bank_7.png" /> kumisi — osm_bank'
            });
var format_kumisisaxli_8 = new ol.format.GeoJSON();
var features_kumisisaxli_8 = format_kumisisaxli_8.readFeatures(json_kumisisaxli_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisisaxli_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisisaxli_8.addFeatures(features_kumisisaxli_8);
var lyr_kumisisaxli_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisisaxli_8, 
                style: style_kumisisaxli_8,
                popuplayertitle: 'kumisi — saxli',
                interactive: true,
                title: '<img src="styles/legend/kumisisaxli_8.png" /> kumisi — saxli'
            });
var format_kumisiskola_9 = new ol.format.GeoJSON();
var features_kumisiskola_9 = format_kumisiskola_9.readFeatures(json_kumisiskola_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisiskola_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisiskola_9.addFeatures(features_kumisiskola_9);
var lyr_kumisiskola_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisiskola_9, 
                style: style_kumisiskola_9,
                popuplayertitle: 'kumisi — skola',
                interactive: true,
                title: '<img src="styles/legend/kumisiskola_9.png" /> kumisi — skola'
            });
var format_kumisistadioni_10 = new ol.format.GeoJSON();
var features_kumisistadioni_10 = format_kumisistadioni_10.readFeatures(json_kumisistadioni_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kumisistadioni_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kumisistadioni_10.addFeatures(features_kumisistadioni_10);
var lyr_kumisistadioni_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kumisistadioni_10, 
                style: style_kumisistadioni_10,
                popuplayertitle: 'kumisi — stadioni',
                interactive: true,
                title: '<img src="styles/legend/kumisistadioni_10.png" /> kumisi — stadioni'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_kumisitye_1.setVisible(true);lyr_gardabani_osm_water_reprojected_utm_2.setVisible(true);lyr_kumisigza_3.setVisible(true);lyr_kumisiattraction_GPS_4.setVisible(true);lyr_kumisibankebi_GPS_5.setVisible(true);lyr_kumisiosm_attraction_6.setVisible(true);lyr_kumisiosm_bank_7.setVisible(true);lyr_kumisisaxli_8.setVisible(true);lyr_kumisiskola_9.setVisible(true);lyr_kumisistadioni_10.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_kumisitye_1,lyr_gardabani_osm_water_reprojected_utm_2,lyr_kumisigza_3,lyr_kumisiattraction_GPS_4,lyr_kumisibankebi_GPS_5,lyr_kumisiosm_attraction_6,lyr_kumisiosm_bank_7,lyr_kumisisaxli_8,lyr_kumisiskola_9,lyr_kumisistadioni_10];
lyr_kumisitye_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'area(38N)': 'area(38N)', 'perimeter(38N)': 'perimeter(38N)', 'edited': 'edited', });
lyr_gardabani_osm_water_reprojected_utm_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'area_utm': 'area_utm', });
lyr_kumisigza_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'street_name': 'street_name', 'length(38N)': 'length(38N)', 'edited': 'edited', 'type': 'type', });
lyr_kumisiattraction_GPS_4.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'X': 'X', 'Y': 'Y', });
lyr_kumisibankebi_GPS_5.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'Y': 'Y', });
lyr_kumisiosm_attraction_6.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'X': 'X', 'Y': 'Y', });
lyr_kumisiosm_bank_7.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'Y': 'Y', });
lyr_kumisisaxli_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'mflobeli': 'mflobeli', 'cad_code_1': 'cad_code_1', 'cad_code_2': 'cad_code_2', 'X': 'X', 'Y': 'Y', });
lyr_kumisiskola_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_kumisistadioni_10.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_kumisitye_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'name': '', 'area(38N)': '', 'perimeter(38N)': '', 'edited': '', });
lyr_gardabani_osm_water_reprojected_utm_2.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'area_utm': 'TextEdit', });
lyr_kumisigza_3.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'street_name': 'TextEdit', 'length(38N)': 'TextEdit', 'edited': 'TextEdit', 'type': 'TextEdit', });
lyr_kumisiattraction_GPS_4.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'X': '', 'Y': '', });
lyr_kumisibankebi_GPS_5.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'x': '', 'Y': '', });
lyr_kumisiosm_attraction_6.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'X': '', 'Y': '', });
lyr_kumisiosm_bank_7.set('fieldImages', {'fid': '', 'osm_id': '', 'code': '', 'fclass': '', 'name': '', 'x': '', 'Y': '', });
lyr_kumisisaxli_8.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'mflobeli': 'TextEdit', 'cad_code_1': 'TextEdit', 'cad_code_2': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_kumisiskola_9.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_kumisistadioni_10.set('fieldImages', {'fid': '', 'id': '', });
lyr_kumisitye_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'name': 'no label', 'area(38N)': 'inline label - always visible', 'perimeter(38N)': 'no label', 'edited': 'no label', });
lyr_gardabani_osm_water_reprojected_utm_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'area_utm': 'no label', });
lyr_kumisigza_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'street_name': 'inline label - always visible', 'length(38N)': 'no label', 'edited': 'no label', 'type': 'no label', });
lyr_kumisiattraction_GPS_4.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_kumisibankebi_GPS_5.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'x': 'no label', 'Y': 'no label', });
lyr_kumisiosm_attraction_6.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_kumisiosm_bank_7.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'x': 'no label', 'Y': 'no label', });
lyr_kumisisaxli_8.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'mflobeli': 'no label', 'cad_code_1': 'no label', 'cad_code_2': 'no label', 'X': 'no label', 'Y': 'no label', });
lyr_kumisiskola_9.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_kumisistadioni_10.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_kumisistadioni_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});