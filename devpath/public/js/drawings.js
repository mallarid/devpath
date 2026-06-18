const DRAWING_TYPES = {
  'residential-addition': {
    label: 'Residential addition',
    sub: 'Rear, side, or second-storey additions',
    drawings: [
      { id:'site-plan', name:'Site plan', desc:'Property lines, existing and proposed footprint, setbacks, north arrow, and scale.', req:'required' },
      { id:'floor-existing', name:'Floor plan — existing', desc:'All existing floor levels at 1:50 or 1:100 scale.', req:'required' },
      { id:'floor-proposed', name:'Floor plan — proposed', desc:'All proposed floor levels with dimensions, room labels, door/window sizes.', req:'required' },
      { id:'elevations', name:'Elevations — all affected', desc:'Minimum two elevations showing existing and proposed conditions with heights.', req:'required' },
      { id:'section', name:'Building section', desc:'Minimum one cross-section through the addition.', req:'required' },
      { id:'energy', name:'Energy compliance form', desc:'BC Energy Step Code compliance worksheet.', req:'required' },
      { id:'structural', name:'Structural drawings', desc:'Engineer-stamped if new foundation or roof members involved.', req:'recommended' },
      { id:'drainage', name:'Drainage / landscape plan', desc:'Stormwater management if lot coverage increases.', req:'optional' },
    ]
  },
  'new-home': {
    label: 'New single-family home',
    sub: 'Full new construction on vacant or cleared lot',
    drawings: [
      { id:'site-plan', name:'Site plan', desc:'Property lines, proposed footprint, setbacks, driveways, north arrow, and scale.', req:'required' },
      { id:'floor-all', name:'Floor plans — all levels', desc:'All floor levels including basement, at 1:50 or 1:100.', req:'required' },
      { id:'elevations-4', name:'Elevations — all four sides', desc:'All four building elevations with finished grade, eave, and ridge heights.', req:'required' },
      { id:'sections', name:'Building sections', desc:'Minimum two cross-sections through the building.', req:'required' },
      { id:'foundation', name:'Foundation plan', desc:'Footing sizes, foundation walls, and drainage layer.', req:'required' },
      { id:'roof', name:'Roof plan', desc:'Slope, drainage direction, valleys, and overhangs.', req:'required' },
      { id:'structural', name:'Structural drawings', desc:'Engineer-stamped structural plans for all framing systems.', req:'required' },
      { id:'energy', name:'Energy compliance form', desc:'BC Energy Step Code — Step 3 minimum.', req:'required' },
      { id:'stormwater', name:'Stormwater management plan', desc:'Engineer-signed if lot over 500m².', req:'recommended' },
      { id:'survey', name:'Site survey', desc:'BC Land Surveyor stamped survey confirming lot dimensions and grade.', req:'recommended' },
    ]
  },
  'adu': {
    label: 'Accessory dwelling unit',
    sub: 'Laneway home, secondary suite, or carriage house',
    drawings: [
      { id:'site-plan', name:'Site plan', desc:'Both principal dwelling and ADU footprint, setbacks, parking, and access.', req:'required' },
      { id:'floor-adu', name:'Floor plan — ADU', desc:'Full floor plan with dimensions, ceiling heights, and separate entrance shown.', req:'required' },
      { id:'elevations', name:'Elevations — all sides', desc:'All four elevations of the ADU with height dimensions.', req:'required' },
      { id:'section', name:'Building section', desc:'Section showing floor-to-ceiling heights and fire separation assembly.', req:'required' },
      { id:'fire-sep', name:'Fire separation detail', desc:'1-hour fire separation between ADU and principal dwelling if attached.', req:'required' },
      { id:'energy', name:'Energy compliance form', desc:'BC Energy Step Code compliance worksheet.', req:'required' },
      { id:'structural', name:'Structural drawings', desc:'Required if detached ADU with new foundation.', req:'recommended' },
      { id:'utility', name:'Utility servicing sketch', desc:'Water, sewer, and electrical connection points.', req:'optional' },
    ]
  },
  'commercial': {
    label: 'Commercial renovation',
    sub: 'Interior or exterior work to existing commercial space',
    drawings: [
      { id:'site-plan', name:'Site plan', desc:'Building on lot, parking, access routes, and any exterior changes.', req:'required' },
      { id:'floor-plan', name:'Floor plan — existing & proposed', desc:'Both layouts with dimensions, occupancy areas, and exit paths.', req:'required' },
      { id:'egress', name:'Egress & life safety plan', desc:'Exit signs, fire extinguishers, emergency lighting, and travel distances.', req:'required' },
      { id:'elevations', name:'Elevations — if exterior work', desc:'Required if any exterior facade changes are proposed.', req:'required' },
      { id:'accessibility', name:'Accessibility compliance plan', desc:'Accessible route, washroom compliance, and entrance details.', req:'required' },
      { id:'mechanical', name:'Mechanical / HVAC plan', desc:'If mechanical systems are being added, altered, or extended.', req:'recommended' },
      { id:'electrical', name:'Electrical plan', desc:'If electrical panel, service, or distribution is being altered.', req:'recommended' },
      { id:'structural', name:'Structural drawings', desc:'Engineer-stamped if load-bearing walls are altered.', req:'recommended' },
    ]
  }
};

if (typeof module !== 'undefined') module.exports = DRAWING_TYPES;
