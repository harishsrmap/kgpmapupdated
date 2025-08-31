ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([57.784408, 6.623731, 122.718979, 36.808161]);
var wms_layers = [];

var format_IND_adm2_0 = new ol.format.GeoJSON();
var features_IND_adm2_0 = format_IND_adm2_0.readFeatures(json_IND_adm2_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_IND_adm2_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IND_adm2_0.addFeatures(features_IND_adm2_0);
var lyr_IND_adm2_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IND_adm2_0, 
                style: style_IND_adm2_0,
                popuplayertitle: "IND_adm2",
                interactive: true,
                title: '<img src="styles/legend/IND_adm2_0.png" /> IND_adm2'
            });

lyr_IND_adm2_0.setVisible(true);
var layersList = [lyr_IND_adm2_0];
lyr_IND_adm2_0.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'ID_2': 'ID_2', 'NAME_2': 'NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'NL_NAME_2': 'NL_NAME_2', 'VARNAME_2': 'VARNAME_2', });
lyr_IND_adm2_0.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'ID_1': '', 'NAME_1': '', 'ID_2': '', 'NAME_2': '', 'TYPE_2': '', 'ENGTYPE_2': '', 'NL_NAME_2': '', 'VARNAME_2': '', });
lyr_IND_adm2_0.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'ID_2': 'no label', 'NAME_2': 'no label', 'TYPE_2': 'no label', 'ENGTYPE_2': 'no label', 'NL_NAME_2': 'no label', 'VARNAME_2': 'no label', });
lyr_IND_adm2_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});