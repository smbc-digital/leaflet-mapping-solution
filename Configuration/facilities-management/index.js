import Leaflet from 'leaflet'
import {} from './Popups'
import {} from './Styles'

const Configuration = {
    Map: {StartingZoom: 16, Latitude: 53.406045, Longitude: -2.1584095},
    Tiles: {Token: '3G26OzBg7XRROryDwG1o1CZRmIx66ulo'},
    LayerControlOptions: { keyGraphic: true, groupCheckboxes: true },
    DynamicData: 
    [
        {
            key: 'Council Owned Land',
            url: 'wms',
            visibleByDefault: false,
            layerOptions: {
                layers: 'land_ownership:council_owned_land',
                key: {align: 'below'},
                popup: {
                    icon: 'fa fa-image',
                    body: {
                      'Committee': 'committee_new',
                      'Title Number': 'titlenumber',
                      'Tenure': 'tenure',
                    }
                  },
            },
        },

        {
            key: 'FM Buildings',
            url: 'wms',
            visibleByDefault: true,
            layerOptions: {
                layers: 'buildings_and_land:fm_buildings_from_mri',
                popup: {
                    icon: 'fa fa-home',
                    body: {
                        'Code': 'building_code',
                        'Building': 'building_name',
                        'Address': 'address',
                        'Postcode': 'postcode',
                    }
                  },
            },
        },
        
        {
            key: 'Buildings on Council Land',
            url: 'wms',
            visibleByDefault: false,
            layerOptions: {
                layers: 'land_ownership:buildings_on_smbc_land',
                popup: {
                    icon: 'fa fa-home',
                    body: {
                      'Address': 'address',
                    }
                  },
            },
        },

        // {
        //     key: 'Live Leases',
        //     url: 'wms',
        //     visibleByDefault: true,
        //     layerOptions: {
        //         layers: 'land_ownership:leases',
        //         popup: {
        //             icon: 'fa fa-file-text',
        //             body: {
        //               'Lease ID': 'description',
        //               'Lease Type': 'leasetype',
        //               'Property Leased': 'propertyleased',
        //               'Property Type': 'propertytype',
        //             }
        //           },
        //     },
        // },

    ]
}

export default Configuration