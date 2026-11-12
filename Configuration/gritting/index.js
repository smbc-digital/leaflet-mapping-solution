import Leaflet from 'leaflet'
import {grittingroutesPopup,gritboxesPopup} from './Popups'
import {grittingroutesStyle,gritboxesStyle} from './Styles'

const Configuration = {
    Map: {},
    Tiles: {Token: '3G26OzBg7XRROryDwG1o1CZRmIx66ulo'},
    LayerControlOptions: { keyGraphic: true, groupCheckboxes: true },
    DynamicData:
    [
        {
            key: 'Gritting Routes',
            url: 'wms',
            layerOptions: {
                layers: 'highway_assets:gritting_routes',
                key: {align: 'below'},
                popup: {
                    icon: 'fa fa-road',
                    body: {
                        'Route Type': 'classification',
                        'Route Number': 'route',
                        'Street': 'name',
                    }
                  },
            },
            visibleByDefault: true
        },

        {
            key: 'Grit Boxes',
            url: 'wms',
            layerOptions: {
                layers: 'highway_assets:grit_boxes',
                key: {align: 'below'},
                popup: {
                    icon: 'fa fa-snowflake',
                    body: {
                        'Street': 'street',
                        'Location': 'position'
                    }
                  },
            },
            visibleByDefault: true
        },
        
    ],
}

export default Configuration