var wms_layers = [];


        var lyr_EsriStreet_0 = new ol.layer.Tile({
            'title': 'Esri Street',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_pers_1 = new ol.format.GeoJSON();
var features_pers_1 = format_pers_1.readFeatures(json_pers_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pers_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pers_1.addFeatures(features_pers_1);
var lyr_pers_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pers_1, 
                style: style_pers_1,
                popuplayertitle: 'pers',
                interactive: true,
                title: '<img src="styles/legend/pers_1.png" /> pers'
            });
var format_webpaginas_2 = new ol.format.GeoJSON();
var features_webpaginas_2 = format_webpaginas_2.readFeatures(json_webpaginas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_webpaginas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_webpaginas_2.addFeatures(features_webpaginas_2);
var lyr_webpaginas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_webpaginas_2, 
                style: style_webpaginas_2,
                popuplayertitle: 'webpaginas',
                interactive: true,
                title: '<img src="styles/legend/webpaginas_2.png" /> webpaginas'
            });
var format_boeken_3 = new ol.format.GeoJSON();
var features_boeken_3 = format_boeken_3.readFeatures(json_boeken_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_boeken_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_boeken_3.addFeatures(features_boeken_3);
var lyr_boeken_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_boeken_3, 
                style: style_boeken_3,
                popuplayertitle: 'boeken',
                interactive: true,
                title: '<img src="styles/legend/boeken_3.png" /> boeken'
            });
var format_kunstenaars_4 = new ol.format.GeoJSON();
var features_kunstenaars_4 = format_kunstenaars_4.readFeatures(json_kunstenaars_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kunstenaars_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kunstenaars_4.addFeatures(features_kunstenaars_4);
var lyr_kunstenaars_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kunstenaars_4, 
                style: style_kunstenaars_4,
                popuplayertitle: 'kunstenaars',
                interactive: true,
                title: '<img src="styles/legend/kunstenaars_4.png" /> kunstenaars'
            });
var format_kerkfotografie_5 = new ol.format.GeoJSON();
var features_kerkfotografie_5 = format_kerkfotografie_5.readFeatures(json_kerkfotografie_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kerkfotografie_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kerkfotografie_5.addFeatures(features_kerkfotografie_5);
var lyr_kerkfotografie_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kerkfotografie_5, 
                style: style_kerkfotografie_5,
                popuplayertitle: 'kerkfotografie',
                interactive: true,
                title: '<img src="styles/legend/kerkfotografie_5.png" /> kerkfotografie'
            });
var format_mijnstreek_6 = new ol.format.GeoJSON();
var features_mijnstreek_6 = format_mijnstreek_6.readFeatures(json_mijnstreek_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mijnstreek_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mijnstreek_6.addFeatures(features_mijnstreek_6);
var lyr_mijnstreek_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mijnstreek_6, 
                style: style_mijnstreek_6,
                popuplayertitle: 'mijnstreek',
                interactive: true,
                title: '<img src="styles/legend/mijnstreek_6.png" /> mijnstreek'
            });
var format_maas_en_waal_7 = new ol.format.GeoJSON();
var features_maas_en_waal_7 = format_maas_en_waal_7.readFeatures(json_maas_en_waal_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_maas_en_waal_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_maas_en_waal_7.addFeatures(features_maas_en_waal_7);
var lyr_maas_en_waal_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_maas_en_waal_7, 
                style: style_maas_en_waal_7,
                popuplayertitle: 'maas_en_waal',
                interactive: true,
                title: '<img src="styles/legend/maas_en_waal_7.png" /> maas_en_waal'
            });
var format_oostbrabant_8 = new ol.format.GeoJSON();
var features_oostbrabant_8 = format_oostbrabant_8.readFeatures(json_oostbrabant_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_oostbrabant_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_oostbrabant_8.addFeatures(features_oostbrabant_8);
var lyr_oostbrabant_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_oostbrabant_8, 
                style: style_oostbrabant_8,
                popuplayertitle: 'oostbrabant',
                interactive: true,
                title: '<img src="styles/legend/oostbrabant_8.png" /> oostbrabant'
            });
var format_beeldbankRCE_9 = new ol.format.GeoJSON();
var features_beeldbankRCE_9 = format_beeldbankRCE_9.readFeatures(json_beeldbankRCE_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_beeldbankRCE_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_beeldbankRCE_9.addFeatures(features_beeldbankRCE_9);
var lyr_beeldbankRCE_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_beeldbankRCE_9, 
                style: style_beeldbankRCE_9,
                popuplayertitle: 'beeldbankRCE',
                interactive: true,
                title: '<img src="styles/legend/beeldbankRCE_9.png" /> beeldbankRCE'
            });
var format_limburg_10 = new ol.format.GeoJSON();
var features_limburg_10 = format_limburg_10.readFeatures(json_limburg_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_limburg_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_limburg_10.addFeatures(features_limburg_10);
var lyr_limburg_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_limburg_10, 
                style: style_limburg_10,
                popuplayertitle: 'limburg',
                interactive: true,
                title: '<img src="styles/legend/limburg_10.png" /> limburg'
            });

lyr_EsriStreet_0.setVisible(true);lyr_pers_1.setVisible(true);lyr_webpaginas_2.setVisible(true);lyr_boeken_3.setVisible(true);lyr_kunstenaars_4.setVisible(true);lyr_kerkfotografie_5.setVisible(true);lyr_mijnstreek_6.setVisible(true);lyr_maas_en_waal_7.setVisible(true);lyr_oostbrabant_8.setVisible(true);lyr_beeldbankRCE_9.setVisible(true);lyr_limburg_10.setVisible(true);
var layersList = [lyr_EsriStreet_0,lyr_pers_1,lyr_webpaginas_2,lyr_boeken_3,lyr_kunstenaars_4,lyr_kerkfotografie_5,lyr_mijnstreek_6,lyr_maas_en_waal_7,lyr_oostbrabant_8,lyr_beeldbankRCE_9,lyr_limburg_10];
lyr_pers_1.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'link': 'link', 'trefwoord': 'trefwoord', 'link_id': 'link_id', });
lyr_webpaginas_2.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'link': 'link', 'gebouw': 'gebouw', 'extra': 'extra', 'trefwoord': 'trefwoord', 'link_id': 'link_id', 'geom-leeg': 'geom-leeg', 'leeg_geom': 'leeg_geom', 'geom_leeg': 'geom_leeg', 'controle': 'controle', });
lyr_boeken_3.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'titel': 'titel', 'auteur': 'auteur', 'uitgever': 'uitgever', 'isbn': 'isbn', 'trefwoord': 'trefwoord', });
lyr_kunstenaars_4.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'kuntenaar': 'kuntenaar', 'titel': 'titel', 'link': 'link', });
lyr_kerkfotografie_5.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'link': 'link', 'tefwoord': 'tefwoord', 'trefwoord': 'trefwoord', });
lyr_mijnstreek_6.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'link': 'link', 'trefwoord': 'trefwoord', });
lyr_maas_en_waal_7.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'kerk': 'kerk', 'link': 'link', 'trefwoord': 'trefwoord', });
lyr_oostbrabant_8.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'link': 'link', 'trefwoord': 'trefwoord', 'link_id': 'link_id', });
lyr_beeldbankRCE_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'adres': 'adres', 'gebouw': 'gebouw', 'link': 'link', 'trefwoord': 'trefwoord', 'link_id': 'link_id', 'plaats': 'plaats', });
lyr_limburg_10.set('fieldAliases', {'id': 'id', 'plaats': 'plaats', 'gebouw': 'gebouw', 'link': 'link', 'trefwoord': 'trefwoord', });
lyr_pers_1.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'link': 'TextEdit', 'trefwoord': 'TextEdit', 'link_id': 'TextEdit', });
lyr_webpaginas_2.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'link': 'TextEdit', 'gebouw': 'TextEdit', 'extra': 'TextEdit', 'trefwoord': 'TextEdit', 'link_id': 'TextEdit', 'geom-leeg': 'TextEdit', 'leeg_geom': 'TextEdit', 'geom_leeg': 'TextEdit', 'controle': 'Range', });
lyr_boeken_3.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'titel': 'TextEdit', 'auteur': 'TextEdit', 'uitgever': 'TextEdit', 'isbn': 'TextEdit', 'trefwoord': 'TextEdit', });
lyr_kunstenaars_4.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'kuntenaar': 'TextEdit', 'titel': 'TextEdit', 'link': 'TextEdit', });
lyr_kerkfotografie_5.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'link': 'TextEdit', 'tefwoord': 'TextEdit', 'trefwoord': 'TextEdit', });
lyr_mijnstreek_6.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'link': 'TextEdit', 'trefwoord': 'TextEdit', });
lyr_maas_en_waal_7.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'kerk': 'TextEdit', 'link': 'TextEdit', 'trefwoord': 'TextEdit', });
lyr_oostbrabant_8.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'link': 'TextEdit', 'trefwoord': 'TextEdit', 'link_id': 'TextEdit', });
lyr_beeldbankRCE_9.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'adres': 'TextEdit', 'gebouw': 'TextEdit', 'link': 'TextEdit', 'trefwoord': 'TextEdit', 'link_id': 'TextEdit', 'plaats': 'TextEdit', });
lyr_limburg_10.set('fieldImages', {'id': 'TextEdit', 'plaats': 'TextEdit', 'gebouw': 'TextEdit', 'link': 'TextEdit', 'trefwoord': 'TextEdit', });
lyr_pers_1.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'link': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', 'link_id': 'inline label - visible with data', });
lyr_webpaginas_2.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'link': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'extra': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', 'link_id': 'inline label - visible with data', 'geom-leeg': 'hidden field', 'leeg_geom': 'hidden field', 'geom_leeg': 'hidden field', 'controle': 'hidden field', });
lyr_boeken_3.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'titel': 'inline label - visible with data', 'auteur': 'inline label - visible with data', 'uitgever': 'inline label - visible with data', 'isbn': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', });
lyr_kunstenaars_4.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'kuntenaar': 'inline label - visible with data', 'titel': 'inline label - visible with data', 'link': 'inline label - visible with data', });
lyr_kerkfotografie_5.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'link': 'inline label - visible with data', 'tefwoord': 'hidden field', 'trefwoord': 'inline label - visible with data', });
lyr_mijnstreek_6.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'link': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', });
lyr_maas_en_waal_7.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'kerk': 'inline label - visible with data', 'link': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', });
lyr_oostbrabant_8.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'link': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', 'link_id': 'inline label - visible with data', });
lyr_beeldbankRCE_9.set('fieldLabels', {'fid': 'hidden field', 'id': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'link': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', 'link_id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', });
lyr_limburg_10.set('fieldLabels', {'id': 'inline label - visible with data', 'plaats': 'inline label - visible with data', 'gebouw': 'inline label - visible with data', 'link': 'inline label - visible with data', 'trefwoord': 'inline label - visible with data', });
lyr_limburg_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});