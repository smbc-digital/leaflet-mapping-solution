const taxirankspointsPopup = (feature, layer) => {
  
  const content = `<div class="smbc-map__item">
    <div class="smbc-map__item__header__block">
      <i class="fas fa-taxi smbc-map__item__header__block__icon" aria-hidden="true"></i>
      <span class="smbc-map__item__header__block__title">Taxi Ranks</span>
    </div>
    <div class="smbc-map__item__body">
      <p>Location: ${feature.properties.desc}</p>
    </div>
  </div>`
 
  layer.bindPopup(content)
 }

 const wardPopup = (properties) => {
  return `<div class="smbc-map__item">
    <div class="smbc-map__item__header__block">
      <i class="fas fa-map-marker-alt smbc-map__item__header__block__icon" ></i>
      <span class="smbc-map__item__header__block__title">Ward</span>
    </div>
    <div class="smbc-map__item__body">
      <p>Ward: ${properties.ward_name}</p>
      <p>Councillors: <br>
      ${properties.cllr_1} (${properties.cllr_1_party})<p> 
      ${properties.cllr_2} (${properties.cllr_2_party})<p> 
      ${properties.cllr_3} (${properties.cllr_3_party}) </p>
    </div>
  </div>`

  layer.bindPopup(content)
}

export {
  wardPopup
}