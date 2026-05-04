export interface Location {
  id: string;
  name: string;
  rank: number;
  coordinates: { lat: number; lng: number };
  elevation: number;
  directions: string;
  hostTrees: string[];
  foragingPressure: 'low' | 'moderate' | 'high';
  accessType: 'public' | 'park' | 'roadside';
  confidenceScore: number;
  rationale: string;
  onSiteIndicators: string[];
  bestTiming: 'early-morning' | 'morning' | 'afternoon' | 'all-day';
  notes: string;
  googleMapsUrl: string;
  habitatFeatures: {
    aspect: string;
    soilType: string;
    canopyCover: string;
    waterProximity: string;
  };
  accessibility: {
    difficulty: 'easy' | 'moderate' | 'strenuous';
    parking: string;
    walkDistance: string;
    terrain: string;
  };
  safetyConsiderations: string[];
  permissionsRequired: string;
}

export interface BackupLocation {
  name: string;
  coordinates: { lat: number; lng: number };
  why: string;
  directions: string;
  googleMapsUrl: string;
}

export const primaryLocations: Location[] = [
  {
    id: 'lenswood-ridge',
    name: 'Lenswood Ridge — Oakbank Road Corridor',
    rank: 3,
    coordinates: { lat: -34.9562, lng: 138.8134 },
    elevation: 480,
    directions:
      'From Adelaide, take the Southeast Freeway to Lobethal Road. Head through Woodside toward Lenswood. Park in the lay-by at the junction of Oakbank Road and Frick Road. Walk the forest edge heading north-east along the drainage line.',
    hostTrees: ['Quercus robur (English Oak)', 'Quercus cerris (Turkey Oak)', 'Pinus radiata'],
    foragingPressure: 'low',
    accessType: 'roadside',
    confidenceScore: 42,
    rationale:
      'North-facing slope at 480m elevation with 40+ year-old oak stand providing established mycorrhizal networks. Soil temperatures are ideal (10–13°C). HOWEVER: 54mm of rain fell on 3–4 May, leaving the ground completely saturated. Porcini do not fruit in waterlogged substrate — the site needs 2–3 more days of drying. The post-rain fruiting window is expected to open around 8–9 May. This will be the #1 site once drying occurs. Plan to return Thursday–Friday.',
    onSiteIndicators: [
      'Saturated leaf litter — water pooling on the surface (too wet for fruiting today)',
      'Previous season pin holes indicating active mycelium networks',
      'Look for fly agaric (Amanita muscaria) once drying begins — a reliable co-fruiting indicator',
      'Creek in the drainage line is running — confirms deep moisture recharge',
      'When ground dries: look for subtle soil doming or cracking between exposed oak roots',
    ],
    bestTiming: 'morning',
    notes:
      'TODAY: Ground is too wet for productive foraging. The 54mm rain event (3–4 May) has saturated the substrate. Porcini need 2–3 days of drying after heavy rain. BEST WINDOW: 8–9 May (Thu–Fri). Park responsibly and do not block farm access. Cut — do not pull — the stipe to preserve the mycelium.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9562,138.8134',
    habitatFeatures: {
      aspect: 'North-facing slope with moderate gradient (15–20°). Receives morning sun but afternoon shade from the ridge crest. Ideal for slow, even soil warming.',
      soilType: 'Deep brown loam over schist, 30–50cm organic horizon. Excellent water retention with good drainage. pH 5.8–6.2 (slightly acidic, ideal for B. edulis).',
      canopyCover: 'Dense oak canopy (70–80% cover) with scattered pine. Dappled light on forest floor — the classic Porcini light regime.',
      waterProximity: 'Seasonal drainage line 50m downslope. Subsurface seepage maintains root-zone moisture even during dry spells.',
    },
    accessibility: {
      difficulty: 'moderate',
      parking: 'Lay-by at Oakbank/Frick Road junction (3–4 vehicles). Do not block farm gates.',
      walkDistance: '200–600m along the forest edge. Some off-trail navigation required.',
      terrain: 'Sloping ground with loose leaf litter. Can be slippery after rain. Sturdy boots essential.',
    },
    safetyConsiderations: [
      'Farm traffic on Oakbank Road — park well clear of the carriageway',
      'Ticks are present in long grass at the forest margin — check clothing after foraging',
      'Mobile reception is patchy in the gully; download offline maps before visiting',
      'Snake risk moderate — brown snakes active in sunny clearings on warm autumn days',
    ],
    permissionsRequired: 'Roadside reserve — public access. Do not cross fences onto private farmland.',
  },
  {
    id: 'basket-range-gully',
    name: 'Basket Range — Gully Creek Drainage',
    rank: 7,
    coordinates: { lat: -34.9889, lng: 138.7956 },
    elevation: 395,
    directions:
      'Take Greenhill Road from Adelaide to Basket Range Road. Turn right onto Basket Range Road and continue 3.2km. A gravel pull-off on the left marks a walking trail descending into the gully drainage. Follow the creek line downstream for 600m.',
    hostTrees: ['Quercus robur (English Oak)', 'Eucalyptus obliqua (Messmate)', 'Acacia melanoxylon (Blackwood)'],
    foragingPressure: 'moderate',
    accessType: 'roadside',
    confidenceScore: 35,
    rationale:
      'South-facing gully at 395m with excellent moisture retention and mature oaks along the riparian margin. The 54mm rain event has completely flooded the gully floor — creek is running, leaf litter is waterlogged, and the site is currently too wet for fruiting. Gully positions drain slower than slopes, so this site may need until 9–10 May to reach optimal moisture. Less visited than Stirling. Will be very productive once the drying window opens.',
    onSiteIndicators: [
      'Creek is running — confirms deep moisture recharge but also means ground is flooded',
      'Dense moss growth on rock faces — saturated conditions',
      'Water pooling on the gully floor — too wet for fruiting today',
      'Blackwood leaf litter mixing with oak duff in the riparian zone',
      'When drying begins: listen for the transition from dripping to damp silence',
    ],
    bestTiming: 'morning',
    notes:
      'TODAY: Gully floor is flooded and too wet for foraging. Wait until 9–10 May. Be aware of private property boundaries. Flash flood risk if more rain falls — check forecast before entering the gully.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9889,138.7956',
    habitatFeatures: {
      aspect: 'South-facing gully with steep walls (25–35°). Deeply shaded for most of the day. Cold air drainage pools here overnight.',
      soilType: 'Alluvial loam with high organic content from creek deposition. Deep humus layer (40cm+). pH 6.0–6.5.',
      canopyCover: 'Mixed oak-eucalypt canopy (60–70% cover). More open than Lenswood, allowing slightly more ground-level light.',
      waterProximity: 'Permanent creek line with subsurface flow. Root zones are continuously moist from seepage.',
    },
    accessibility: {
      difficulty: 'moderate',
      parking: 'Gravel pull-off for 2 vehicles on Basket Range Road. Can be muddy after rain.',
      walkDistance: '600m downstream along the creek. Some rock-hopping required.',
      terrain: 'Uneven gully floor with creek crossings. Slippery rocks and loose soil. Not suitable for anyone with mobility limitations.',
    },
    safetyConsiderations: [
      'Private property boundaries are not clearly marked — stay in the creek corridor',
      'Flash flood risk if heavy rain occurs while in the gully — check forecast before entering',
      'Leeches are common in the damp creek zone',
      'Limited mobile reception in the gully floor',
    ],
    permissionsRequired: 'Roadside reserve and creek corridor — public access. Do not climb fences or enter adjacent paddocks.',
  },
  {
    id: 'summertown-pine',
    name: 'Summertown — Upper Norton Summit Pine Corridor',
    rank: 5,
    coordinates: { lat: -34.9412, lng: 138.7623 },
    elevation: 510,
    directions:
      'From Adelaide, drive Norton Summit Road to its junction with Summertown Road at the ridge crest. Park at the Summertown Oval car park. Walk south along the verge 400m to the pine plantation edge on the east side of the road.',
    hostTrees: ['Pinus radiata (Monterey Pine)', 'Pinus pinaster (Maritime Pine)'],
    foragingPressure: 'high',
    accessType: 'roadside',
    confidenceScore: 38,
    rationale:
      'Highest elevation site at 510m with cool, stable soil temperatures (8–10°C). Radiata pine is a reliable host. The 54mm rain event has saturated the pine duff layer. Pine sites drain faster than oak gullies due to the sandy loam and needle duff, so this site may dry 1 day sooner — potential for 7–8 May. Heavy foraging pressure remains the limiting factor. The western plantation edge (less accessible) is the best bet once drying occurs.',
    onSiteIndicators: [
      'Pine needle duff that is damp 2–3cm below the surface when scraped',
      'Visible mycelium strands (white threads) in the duff layer',
      'Presence of other boletes (Suillus species) indicating active mycorrhizal conditions',
      'Resinous pine scent mixed with earthy mushroom smell at ground level',
      'Check the western (less-trodden) plantation margin first',
    ],
    bestTiming: 'early-morning',
    notes:
      'This is the most popular site — arrive before 7am to avoid other foragers. Respect the plantation boundary. Be absolutely certain of identification before harvesting any bolete; Rubroboletus species (toxic) can occur in similar habitat.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9412,138.7623',
    habitatFeatures: {
      aspect: 'East-facing plantation slope. Receives early morning sun, warming the soil surface ahead of lower sites.',
      soilType: 'Sandy loam over clay with a thick pine needle duff layer (8–12cm). Acidic pH 5.0–5.5. Well-drained but the duff layer retains moisture.',
      canopyCover: 'Dense pine plantation (80–90% cover). Very low light at ground level — Porcini fruit at the margin and in canopy gaps.',
      waterProximity: 'No permanent water source. Relies entirely on rainfall and duff-layer moisture retention.',
    },
    accessibility: {
      difficulty: 'easy',
      parking: 'Summertown Oval car park (10+ vehicles). Well-maintained.',
      walkDistance: '400m along the road verge to the plantation edge, then variable within the plantation.',
      terrain: 'Flat to gently sloping. Pine needle surface is easy walking but can conceal uneven ground.',
    },
    safetyConsiderations: [
      'High foraging pressure means other foragers may have already visited — arrive early',
      'Rubroboletus satanas (Satan\'s Bolete) has been reported in this area — extreme caution with identification',
      'Forestry operations may occur in the plantation — obey any signage',
      'Road verge walking required — watch for traffic on Norton Summit Road',
    ],
    permissionsRequired: 'Roadside verge is public. Plantation access is generally tolerated but may be restricted during forestry operations.',
  },
  {
    id: 'stirling-oak-walk',
    name: 'Stirling — Aldgate Valley Road Oak Walk',
    rank: 8,
    coordinates: { lat: -35.0034, lng: 138.7234 },
    elevation: 420,
    directions:
      'From Stirling village, head south on Aldgate Valley Road. After 1.4km, a line of mature English oaks lines the road reserve on both sides. Park in the gravel shoulder near the creek crossing at the road low point.',
    hostTrees: ['Quercus robur (English Oak)', 'Quercus ilex (Holly Oak)', 'Eucalyptus camaldulensis (River Red Gum)'],
    foragingPressure: 'high',
    accessType: 'roadside',
    confidenceScore: 30,
    rationale:
      'Mature oak avenue at 420m with reliable mycorrhizal networks. The creek crossing is currently flooded from the 54mm rain event. This is the most well-known Porcini spot in the Hills and receives heavy foraging pressure — it will be picked over quickly once conditions improve. The creek corridor here drains faster than deep gullies, so it may be viable by 8 May. Worth checking if you are in the area later this week, but do not make this your primary destination today.',
    onSiteIndicators: [
      'Evidence of previous foraging (cut stipe bases, disturbed leaf litter)',
      'Oak leaf duff that is still damp beneath the surface',
      'Fly agaric fruiting nearby — a positive co-indicator',
      'Creek-side moss and fern growth confirming moisture',
    ],
    bestTiming: 'early-morning',
    notes:
      'Arrive before 7am or skip entirely. This site is heavily foraged and you are unlikely to find undisturbed specimens after mid-morning. Good for beginners to learn habitat recognition.',
    googleMapsUrl: 'https://maps.google.com/?q=-35.0034,138.7234',
    habitatFeatures: {
      aspect: 'East-west road corridor with a creek crossing at the low point. North and south aspects both present along the avenue.',
      soilType: 'Roadside loam with imported fill in places. Natural soil is brown clay-loam. pH 6.0–6.8.',
      canopyCover: 'Open avenue with 40–50% cover from the oak canopy. More light exposure than forest sites.',
      waterProximity: 'Creek crossing at the road low point. Permanent subsurface flow in the drainage line.',
    },
    accessibility: {
      difficulty: 'easy',
      parking: 'Gravel shoulder near the creek crossing (2–3 vehicles). Road is narrow — park with care.',
      walkDistance: '200–400m along the road reserve on both sides of the creek.',
      terrain: 'Flat road verge. Easy walking. Some embankment near the creek.',
    },
    safetyConsiderations: [
      'Narrow road with vehicle traffic — stay on the verge',
      'High foraging pressure — likely already picked over',
      'Respect nearby residential properties — do not enter private gardens',
      'Dog walkers use this area frequently — be aware of off-lead dogs',
    ],
    permissionsRequired: 'Roadside reserve — public access. Adjacent private property must not be entered.',
  },
  {
    id: 'crafers-west-oak',
    name: 'Crafers West — Piccadilly Valley Oak Margin',
    rank: 4,
    coordinates: { lat: -34.9812, lng: 138.7178 },
    elevation: 450,
    directions:
      'From Crafers, take the Old Mount Barker Road toward Piccadilly. After 2.1km, a stand of mature oaks sits on the western side of the road at the valley head. Limited parking on the road shoulder. Walk the oak margin heading north for 300m.',
    hostTrees: ['Quercus robur (English Oak)', 'Quercus suber (Cork Oak)', 'Pinus radiata'],
    foragingPressure: 'moderate',
    accessType: 'roadside',
    confidenceScore: 40,
    rationale:
      'Valley head at 450m creates a cold air pocket maintaining lower soil temperatures (10–12°C). The mix of oak and pine provides dual mycorrhizal pathways. The 54mm rain has saturated the valley head — cold air drainage means this pocket stays wet longer. Moderate foraging pressure. The oak-pine transition zone is the most productive area once drying occurs (expected 8–9 May). Rising pressure (1020 hPa) indicates clearing weather ahead.',
    onSiteIndicators: [
      'Cold air pooling visible as morning frost or heavy dew in the valley floor',
      'Cork oak bark fragments in the leaf litter — distinctive thick, cracked pieces',
      'Pine needle mixing with oak duff at the oak-pine transition zone',
      'Moisture seepage visible on the road cutting at the valley head',
    ],
    bestTiming: 'morning',
    notes:
      'The valley head position means this site stays cooler longer into the morning — a slight advantage on warmer days. The oak-pine transition zone is the most productive area.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9812,138.7178',
    habitatFeatures: {
      aspect: 'Valley head with converging slopes. Cold air drainage pools here. Shaded until mid-morning by the western ridge.',
      soilType: 'Colluvial loam at the base of the slope, grading to clay-loam on the sides. Deep organic accumulation. pH 5.8–6.3.',
      canopyCover: 'Mixed oak-pine canopy (60–70%). The transition zone between oak and pine is the key fruiting area.',
      waterProximity: 'Seasonal seepage at the valley head. Subsurface flow from the surrounding slopes.',
    },
    accessibility: {
      difficulty: 'moderate',
      parking: 'Road shoulder only (1–2 vehicles). Old Mount Barker Road has fast traffic — park with extreme care.',
      walkDistance: '300m along the oak margin. Some slope navigation required.',
      terrain: 'Sloping ground at the valley head. Loose soil and leaf litter. Moderate footing.',
    },
    safetyConsiderations: [
      'Old Mount Barker Road has fast-moving traffic — stay well off the road',
      'Limited parking — if the shoulder is occupied, do not stop on the road',
      'The valley head can be very cold — dress warmly for early morning visits',
      'Check for forestry or council activity before accessing the pine margin',
    ],
    permissionsRequired: 'Roadside reserve — public access. Do not enter adjacent private property or Cleland Conservation Park boundary.',
  },
  {
    id: 'lobethal-creek',
    name: 'Lobethal — Onkaparinga Creek Oak Belt',
    rank: 2,
    coordinates: { lat: -34.9134, lng: 138.8756 },
    elevation: 360,
    directions:
      'From Lobethal township, follow Onkaparinga Valley Road south for 2.5km. A belt of mature oaks lines the creek corridor on the eastern side. Park at the roadside rest area near the bridge crossing.',
    hostTrees: ['Quercus robur (English Oak)', 'Salix babylonica (Weeping Willow)', 'Eucalyptus viminalis (Manna Gum)'],
    foragingPressure: 'low',
    accessType: 'public',
    confidenceScore: 45,
    rationale:
      'Lower elevation (360m) means warmer soil temperatures (13–16°C), which is at the upper margin of the ideal range for May. However, the Onkaparinga Creek corridor provides consistent moisture and the low foraging pressure is a significant advantage. The 54mm rain has flooded the creek flat — but the alluvial sandy loam here drains faster than the clay gullies higher up. This site may be the FIRST to reach optimal moisture, potentially by 7–8 May. The best prospect at this elevation for the coming week.',
    onSiteIndicators: [
      'Creek flow audible — confirming active moisture supply',
      'Willow leaf litter mixing with oak duff in the riparian zone',
      'Heavy morning dew on grass in the creek flat',
      'Manna gum bark strips on the ground — look near the oak-gum interface',
    ],
    bestTiming: 'morning',
    notes:
      'Lower elevation means this site fruits later in the season (May–June) and is less reliable in April. Worth a check if you are in the Lobethal area but do not make a special trip today.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9134,138.8756',
    habitatFeatures: {
      aspect: 'Broad creek flat with gentle gradient. Open to the north. Receives full morning sun.',
      soilType: 'Alluvial sandy loam with high organic content from regular flooding. pH 6.2–6.8. Well-drained but moisture-retentive.',
      canopyCover: 'Open oak belt along the creek (40–50% cover). More light exposure than forest sites — soil warms faster.',
      waterProximity: 'Onkaparinga Creek — permanent flow. Root zones are continuously supplied with moisture.',
    },
    accessibility: {
      difficulty: 'easy',
      parking: 'Roadside rest area near the bridge (5+ vehicles). Well-maintained.',
      walkDistance: '100–400m along the creek flat. Easy walking on flat ground.',
      terrain: 'Flat creek flat with short grass. Easy walking. Can be boggy after heavy rain.',
    },
    safetyConsiderations: [
      'Lower elevation means warmer soil — less optimal for April fruiting',
      'Creek can rise quickly after upstream rainfall — check conditions before crossing',
      'Cattle may be present in adjacent paddocks — close any gates you open',
      'Willow roots can be tripping hazards in the creek zone',
    ],
    permissionsRequired: 'Roadside reserve and creek corridor — public access. Adjacent farmland is private.',
  },
  {
    id: 'mylor-kuitpo',
    name: 'Mylor — Kuitpo Forest Pine Margin',
    rank: 1,
    coordinates: { lat: -35.0923, lng: 138.7412 },
    elevation: 340,
    directions:
      'From Mylor, take Canoe Tree Road to Kuitpo Colony Road. Park at the forest entrance gate. Walk the eastern firebreak for 800m, checking the pine margin where it meets native vegetation.',
    hostTrees: ['Pinus radiata (Monterey Pine)', 'Pinus pinaster (Maritime Pine)', 'Eucalyptus obliqua (Messmate)'],
    foragingPressure: 'low',
    accessType: 'public',
    confidenceScore: 48,
    rationale:
      'Lowest elevation site at 340m with warmest soil temperatures (13–17°C). The mature Kuitpo plantation provides stable conditions and the pine-eucalypt margin is a known fruiting zone. Very low foraging pressure. The sandy loam over laterite at Kuitpo drains the FASTEST of all sites — this may be the first location to reach optimal moisture after the 54mm rain event, potentially by 6–7 May. The eastern firebreak margin is the most productive zone. Worth an early visit this week.',
    onSiteIndicators: [
      'Pine needle duff damp beneath the surface layer',
      'Native forest leaf litter mixing with pine duff at the margin',
      'Evidence of other fungi (Amanita, Russula) indicating active mycorrhizal conditions',
      'Termite mounds nearby — a sign of warm, stable soil conditions',
    ],
    bestTiming: 'morning',
    notes:
      'This site is better in May–June when soil temperatures drop. Today it is a speculative visit. The eastern firebreak margin is the most productive zone. Kuitpo is a large area — focus your search on the pine-native forest boundary.',
    googleMapsUrl: 'https://maps.google.com/?q=-35.0923,138.7412',
    habitatFeatures: {
      aspect: 'Gently undulating plantation on a broad plateau. No strong aspect. Exposed to wind from all directions.',
      soilType: 'Sandy loam over laterite. Thin organic horizon (5–8cm of pine duff). Acidic pH 4.8–5.3. Well-drained — dries faster than clay sites.',
      canopyCover: 'Dense pine plantation interior (90%+). The margin where pine meets native forest is the key zone (50–60% cover).',
      waterProximity: 'No permanent water source. Relies on rainfall. Duff layer is the primary moisture reservoir.',
    },
    accessibility: {
      difficulty: 'easy',
      parking: 'Forest entrance gate on Kuitpo Colony Road (5+ vehicles). Gravel surface.',
      walkDistance: '800m along the firebreak, then variable within the margin zone.',
      terrain: 'Flat to gently undulating. Firebreak is a graded track — easy walking. Off-track in the margin is uneven but manageable.',
    },
    safetyConsiderations: [
      'Forestry operations are common at Kuitpo — obey all signage and closures',
      'The plantation is a working forest — logging trucks may use forest roads',
      'Low confidence today — do not make a special trip from Adelaide for this site',
      'Mobile reception is very limited in the plantation interior',
    ],
    permissionsRequired: 'ForestrySA land — public access for passive recreation. Foraging is generally tolerated but not explicitly permitted. Check ForestrySA notices for any closures.',
  },
  {
    id: 'norton-summit-gully',
    name: 'Norton Summit — Deep Creek Gully Oaks',
    rank: 6,
    coordinates: { lat: -34.9323, lng: 138.7534 },
    elevation: 470,
    directions:
      'From Norton Summit, take Gorge Road toward Ashton. After 1.8km, a deep gully on the southern side of the road contains mature oaks. Park at the road bend where a small gravel area exists. Descend into the gully carefully — the slope is steep.',
    hostTrees: ['Quercus robur (English Oak)', 'Quercus cerris (Turkey Oak)', 'Eucalyptus obliqua (Messmate)'],
    foragingPressure: 'low',
    accessType: 'roadside',
    confidenceScore: 32,
    rationale:
      'Deep gully at 470m provides excellent cold air drainage and moisture retention. Soil temperatures are ideal (9–11°C). Mature oaks are well-established. The 54mm rain has completely flooded the gully floor — the permanent spring at the gully head is running hard. This site drains the SLOWEST of all locations due to the narrow, steep walls. Expect it to need until 10–11 May to reach optimal moisture. The difficult access deters casual foragers, which is an advantage once conditions improve.',
    onSiteIndicators: [
      'Heavy morning mist pooling in the gully — visible from the road above',
      'Dense fern growth on the gully floor — a reliable moisture indicator',
      'Oak leaf accumulation in the gully bottom (wind-blown from the ridge trees)',
      'Moss-covered rocks and fallen timber — continuous moisture confirmation',
    ],
    bestTiming: 'morning',
    notes:
      'The steep access is the main barrier. Allow extra time for the descent and ascent. The gully floor is the most productive zone. This is a site for experienced foragers with good fitness and navigation skills.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9323,138.7534',
    habitatFeatures: {
      aspect: 'Deep, narrow gully with steep walls (30–40°). Shaded for most of the day. Cold air pools overnight and persists until late morning.',
      soilType: 'Colluvial loam with deep organic accumulation at the gully floor (50cm+). pH 5.5–6.0. Excellent moisture retention.',
      canopyCover: 'Dense oak canopy on the gully walls (70–80%). The floor receives very little direct light — ideal for Porcini.',
      waterProximity: 'Permanent spring seepage at the gully head. Creek flow is reliable year-round in the gully floor.',
    },
    accessibility: {
      difficulty: 'strenuous',
      parking: 'Small gravel area at the road bend (1 vehicle). Road has fast traffic — park with care.',
      walkDistance: '150m descent into the gully (steep), then 300m along the gully floor. Allow 20 minutes each way.',
      terrain: 'Very steep descent on loose soil and leaf litter. Requires good balance and fitness. Not suitable in wet conditions. Walking pole recommended.',
    },
    safetyConsiderations: [
      'The steep descent is the primary hazard — take it slowly and use vegetation for handholds',
      'Do not attempt in wet conditions — the slope becomes dangerously slippery',
      'Tell someone your plans before visiting — the gully is isolated and has no mobile reception',
      'The ascent back to the road is strenuous — allow time and energy for the return',
      'Falling rocks or branches are possible on the steep walls after wind events',
    ],
    permissionsRequired: 'Roadside reserve and gully — public access. The gully is on public land but is not an official recreation area.',
  },
];

export const backupLocations: BackupLocation[] = [
  {
    name: 'Crafers — Cleland Conservation Park Border',
    coordinates: { lat: -34.9723, lng: 138.7089 },
    why: 'Public land with scattered oak and pine at the park boundary. Lighter foraging pressure due to distance from roads. Note: harvesting within Cleland Conservation Park itself is prohibited — stay on the boundary verge.',
    directions: 'Old Mount Barker Road at the Cleland park boundary near the Upper Waterfall car park.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9723,138.7089',
  },
  {
    name: 'Uraidla — Carey Gully Road Oak Stands',
    coordinates: { lat: -34.9678, lng: 138.7834 },
    why: 'Scattered English oak along the roadside verge in a north-facing gully. Less reliable but worth a 20-minute check if other sites are unproductive.',
    directions: 'Carey Gully Road, 1.8km south of Uraidla township. Pull off at the gully crossing.',
    googleMapsUrl: 'https://maps.google.com/?q=-34.9678,138.7834',
  },
  {
    name: 'Hahndorf — Onkaparinga River Reserve',
    coordinates: { lat: -35.0801, lng: 138.8089 },
    why: 'River red gum and oak mix along the Onkaparinga at low elevation. Marginal for April but worth monitoring for late-season fruiting in May–June.',
    directions: 'River reserve access off River Road, 2km east of Hahndorf.',
    googleMapsUrl: 'https://maps.google.com/?q=-35.0801,138.8089',
  },
];
