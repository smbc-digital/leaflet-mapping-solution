import {wardPopup} from './Popups'
const Configuration = {
    Map: {
        StartingZoom: 13,
        Latitude: 53.40824833471594,
        Longitude: -2.160019533292821

    },

    Tiles: {
        Token: '3G26OzBg7XRROryDwG1o1CZRmIx66ulo'
    }, 
    LayerControlOptions: {keyGraphic: true, groupCheckboxes: true},
    DynamicData: 
    [
        
        {
            key: 'Area Committees',
            url: 'wms',
            layerOptions: {
                layers: 'political:committee',
                key: {align: 'below'},
                popup: {
                    icon: 'fas fa-university',
                    body: {
                      'Area Committee': 'committee_name'
                    }
                  },
            },
            displayOverlay: true,
            visibleByDefault: false
        },

        {
            key: 'Ward Area',
            url: 'wms',
            layerOptions: {
                layers: 'political:ward',
                popup: wardPopup
            },
            visibleByDefault: false
        },

        {
            key: 'Parliamentary Boundary',
            url: 'wms',
            layerOptions: {
                layers: 'political:parliamentary',
                popup: {
                    icon: 'far fa-address-book',
                    body: {
                      'Political Constituency': 'name_short',
                      'MP': 'mp_name'
                    }
                  },
                maxZoom: 15
            },
            visibleByDefault: false,
        },
        {
        key: 'Mayoral Development Corporation (MDC)',
        url: 'wms',
        visibleByDefault: false,
        layerOptions: {
            layers: 'mdc:town_centre_proposed',
            popup: { 
                icon: 'fa fa-map-marker',
                body: {
                }
            }
        },
    },   
        {
            key: 'Heat network',
            url: 'wms',
            layerOptions: {
                layers: 'planning:heat_network',
                popup: {
                    icon: 'fa-solid fa-mug-hot',
                    body: {
                      'ID': 'id'
                    }
                  },
                minZoom: 2,
            },
        },
    ],
}

export default Configuration