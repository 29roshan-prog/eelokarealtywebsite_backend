/* Starter listings. PROPERTIES = the 13 from the original prototype.
   PLOTS_AND_VILLAS = added Dec 2026 (real Bangalore projects; prices are indicative
   resale/launch figures from public portals, photos are representative). */
const SOBHA = 'https://www.sobha.com/wp-content/uploads';
const BRIGADE = 'https://d1di04ifehjy6m.cloudfront.net/media/filer_public';
export const PROPERTIES = [
  { title: 'Assetz Marq 2.0', locality: 'Whitefield', price: 12000000, type: 'Apartment', beds: 3, baths: 2, area: 1650, purpose: 'sale', dev: 'Assetz Property', badge: 'Verified Listing', badgeColor: 'green', images: ['https://img.squareyards.com/secondaryPortal/IN_638726560287138697-160125082708278.jpeg'], amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Children Play Area', '24/7 Security', 'Power Backup', 'Landscaped Gardens', 'Indoor Games'], desc: 'Assetz Marq 2.0 is a premium residential project in Whitefield offering thoughtfully designed 2 and 3 BHK apartments with world-class amenities and excellent connectivity.', agent: { name: 'Rahul Sharma', company: 'Eeloka Verified Agent' }, location: { lat: 12.9784, lng: 77.7243 }, featured: true },
  { title: 'Sattva Aeropolis', locality: 'Devanahalli', price: 8500000, type: 'Apartment', beds: 2, baths: 2, area: 1200, purpose: 'sale', dev: 'Sattva Group', badge: 'RERA Registered', badgeColor: 'blue', images: ['https://img.squareyards.com/secondaryPortal/638652206823720223-221024070442442.jpg'], amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Jogging Track', 'Tennis Court', 'Power Backup'], desc: 'Modern residential development near Bangalore International Airport, perfect for professionals and families.', agent: { name: 'Priya Nair', company: 'Sattva Realty' }, location: { lat: 13.2335, lng: 77.7104 } },
  { title: 'Assetz 63 East', locality: 'Sarjapur Road', price: 18000000, type: 'Villa', beds: 4, baths: 3, area: 2800, purpose: 'sale', dev: 'Assetz Property', badge: 'Premium Listing', badgeColor: 'gold', images: ['https://img.squareyards.com/secondaryPortal/IN_638726560287138697-160125082708278.jpeg'], amenities: ['Private Garden', 'Swimming Pool', 'Gym', 'Clubhouse', 'Landscaped Avenues', 'Sports Court'], desc: 'Luxury villas on Sarjapur Road with expansive living spaces, private gardens and premium amenities.', agent: { name: 'Vikram Singh', company: 'Assetz Sales' }, location: { lat: 12.889, lng: 77.738 } },
  { title: 'Sobha Dream Acres', locality: 'Panathur Road', price: 6500000, type: 'Apartment', beds: 2, baths: 1, area: 1050, purpose: 'sale', dev: 'Sobha Ltd', badge: 'Verified Listing', badgeColor: 'green', images: [`${SOBHA}/2021/03/SOBHA-Dream-Acres-New-Tower.webp`, `${SOBHA}/2020/09/0003_Elevation-10-1.webp`, `${SOBHA}/2020/09/0009_ClubHouse-Phase1-1.webp`], amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Children Play Area', 'Jogging Track', 'Amphitheatre'], desc: 'One of the largest residential townships in East Bangalore, offering affordable luxury with top-notch construction quality.', agent: { name: 'Ankit Patel', company: 'Sobha Direct' }, location: { lat: 12.933, lng: 77.711 }, featured: true },
  { title: 'Brigade El Dorado', locality: 'Bagalur', price: 5500000, type: 'Apartment', beds: 2, baths: 2, area: 1100, purpose: 'sale', dev: 'Brigade Group', badge: 'New Launch', badgeColor: 'orange', isNewLaunch: true, images: [`${BRIGADE}/35/42/3542d02f-5763-4537-be29-3926a8ba8e43/aerial-day_hr.webp`, `${BRIGADE}/00/fb/00fba7b3-67a1-433f-b356-46fcd39986f0/aerial-night_hr.webp`, `${BRIGADE}/45/25/452579bf-8850-4435-a2f8-df79400c0f8a/infinity_pool_hr.webp`], amenities: ['Swimming Pool', 'Gym', 'Indoor Games', 'Library', 'Amphitheatre', 'Cycling Track'], desc: 'Thoughtfully planned township near the airport with lush greenery and modern amenities.', agent: { name: 'Deepa Reddy', company: 'Brigade Properties' }, location: { lat: 13.1305, lng: 77.6596 }, featured: true },
  { title: 'Prestige Lakeside Habitat', locality: 'Varthur', price: 15000000, type: 'Apartment', beds: 3, baths: 3, area: 2000, purpose: 'sale', dev: 'Prestige Group', badge: 'Verified Listing', badgeColor: 'green', images: ['https://img.squareyards.com/secondaryPortal/IN_639029913818952615-0201261056215621.jpg'], amenities: ['Lakeside Living', 'Swimming Pool', 'Gym', 'Tennis Court', 'Squash Court', 'Jogging Track', 'Clubhouse'], desc: 'Premium lakeside community in Varthur offering serene living with comprehensive lifestyle amenities.', agent: { name: 'Suresh Kumar', company: 'Prestige Realty' }, location: { lat: 12.9479, lng: 77.7456 } },
  { title: 'Luxury Villa in Whitefield', locality: 'Whitefield', price: 45000, type: 'Villa', beds: 4, baths: 3, area: 3200, purpose: 'rent', dev: 'Private Owner', badge: 'Verified Owner', badgeColor: 'green', images: [`${SOBHA}/2020/09/0001_Entry-gate-2-1.webp`], amenities: ['Fully Furnished', 'Private Garden', 'Modular Kitchen', 'Car Parking', '24/7 Security', 'Power Backup'], desc: 'Beautifully maintained 4 BHK villa in a prime Whitefield location, fully furnished and ready to move in.', agent: { name: 'Meena Iyer', company: 'Independent Agent' }, location: { lat: 12.9698, lng: 77.75 } },
  { title: 'Modern 2BHK in Indiranagar', locality: 'Indiranagar', price: 35000, type: 'Apartment', beds: 2, baths: 2, area: 1100, purpose: 'rent', dev: 'Private Owner', badge: 'Verified', badgeColor: 'green', images: [`${SOBHA}/2020/09/Sobha-Dream-Acres-mobile-interior.webp`], amenities: ['Semi Furnished', 'Modular Kitchen', 'Gym Access', 'Swimming Pool', 'Covered Parking', 'Power Backup'], desc: 'Modern 2 BHK in the heart of Indiranagar with excellent connectivity and lifestyle amenities.', agent: { name: 'Arun Das', company: 'Indiranagar Realty' }, location: { lat: 12.9719, lng: 77.6412 } },
  { title: 'Godrej Splendour', locality: 'Whitefield', price: 7200000, type: 'Apartment', beds: 2, baths: 2, area: 1250, purpose: 'sale', dev: 'Godrej Properties', badge: 'RERA Registered', badgeColor: 'blue', images: ['https://www.godrejproperties.com/_next/image?url=https%3A%2F%2Fgplwebsitecdnblob.blob.core.windows.net%2Fgodrej-cdn%2FImages%2Fc3bf553f-dfa3-4c6e-a85c-c54cceb84369-cmuzam5r1001c66phbk5r8hk1.webp&w=1920&q=75'], amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Children Play Area', 'Badminton Court', 'Library'], desc: 'Premium apartments in Whitefield with Godrej quality construction and thoughtful design.', agent: { name: 'Kavitha Rao', company: 'Godrej Sales' }, location: { lat: 12.977, lng: 77.729 } },
  { title: 'Puravankara Zenium', locality: 'Airport Road', price: 9500000, type: 'Apartment', beds: 3, baths: 2, area: 1550, purpose: 'sale', dev: 'Puravankara', badge: 'Verified Listing', badgeColor: 'green', images: [`${BRIGADE}/b3/3c/b33c33b7-2028-4461-8f58-775be063240e/community-building_hr.webp`], amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Jogging Track', 'Children Play Area', 'Basketball Court'], desc: 'Well-planned residential project on Airport Road offering spacious apartments with premium finishes.', agent: { name: 'Ravi Menon', company: 'Puravankara Realty' }, location: { lat: 13.054, lng: 77.596 } },
  { title: 'Mantri Serenity', locality: 'Kanakapura Road', price: 11000000, type: 'Apartment', beds: 3, baths: 2, area: 1750, purpose: 'sale', dev: 'Mantri Developers', badge: 'Premium Listing', badgeColor: 'gold', images: [`${BRIGADE}/6a/0a/6a0a29bd-49ea-47d9-80ea-9eb6ac5b0d76/main-entry_hr.webp`], amenities: ['Swimming Pool', 'Gym', 'Tennis Court', 'Clubhouse', 'Landscaped Gardens', 'Amphitheatre'], desc: 'Luxury living on Kanakapura Road with spacious layouts, premium amenities and serene green surroundings.', agent: { name: 'Lakshmi Devi', company: 'Mantri Properties' }, location: { lat: 12.8817, lng: 77.561 } },
  { title: 'Commercial Office Space', locality: 'MG Road', price: 120000, type: 'Office', beds: 0, baths: 2, area: 2500, purpose: 'rent', dev: 'Commercial Realty', badge: 'Verified', badgeColor: 'green', images: [`${BRIGADE}/0d/cd/0dcd0525-5a90-41ac-9150-eafa16ad871f/outdoor-zym_hr.webp`], amenities: ['24/7 Access', 'Conference Room', 'High-Speed Internet', 'Power Backup', 'Covered Parking', 'Cafeteria'], desc: 'Premium commercial office space on MG Road with modern interiors and business amenities.', agent: { name: 'Amit Joshi', company: 'Commercial Experts' }, location: { lat: 12.9756, lng: 77.605 } },
  { title: 'Salarpuria Sattva Opus', locality: 'Dasarahalli', price: 6800000, type: 'Apartment', beds: 2, baths: 2, area: 1180, purpose: 'sale', dev: 'Salarpuria Sattva', badge: 'New Launch', badgeColor: 'orange', isNewLaunch: true, images: [`${BRIGADE}/c6/c6/c6c6c4cc-024f-49fd-9c47-b60a7dab685d/central-amenities_hr.webp`], amenities: ['Swimming Pool', 'Gym', 'Clubhouse', 'Jogging Track', 'Children Play Area', 'Multipurpose Hall'], desc: 'New launch offering well-designed apartments with modern amenities in a rapidly developing area.', agent: { name: 'Nisha Gupta', company: 'Sattva Sales' }, location: { lat: 13.0465, lng: 77.5124 } },
];

const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
const PLOT_IMGS = [U('1773215023063-e662ea91a69c'), U('1753012442508-a1e5dbe432a5'), U('1707136119330-924637ec0914'), U('1764222233275-87dc016c11dc')];
const VILLA_IMGS = [U('1580587771525-78b9dba3b914'), U('1613490493576-7fde63acd811'), U('1600596542815-ffad4c1539a9'), U('1613977257592-4871e5fcd7c4'), U('1512917774080-9991f1c4c750')];
const rot = (arr, n) => [...arr.slice(n), ...arr.slice(0, n)];
const REP = 'Representative photos — ask us for actual site photos';

export const PLOTS_AND_VILLAS = [
  { seedKey: 'brigade-oasis-plot', title: '30×40 Villa Plot in Brigade Oasis', locality: 'Devanahalli', price: 8800000, type: 'Plot', beds: 0, baths: 0, area: 1200, plotArea: 1200, facing: 'West', corner: false, gated: true,
    purpose: 'sale', dev: 'Brigade Group', badge: 'RERA Registered', badgeColor: 'blue', featured: true, images: rot(PLOT_IMGS, 0), photoNote: REP,
    specs: { plotArea: 1200, dimensions: '30 x 40', breadth: 30, length: 40, facing: 'West', gated: 'Yes', corner: 'No', rera: 'PRM/KA/RERA/1250/303/PR/041122/005401', ownership: 'Freehold', availability: 'Immediate', project: 'Brigade Oasis' },
    amenities: ['Gated layout', 'Clubhouse', 'Kids play area', 'Fitness park', 'Pocket gardens', 'Underground drainage', 'Paved roads', '24×7 security'],
    desc: 'West-facing 1,200 sq ft (30×40) villa plot in Brigade Oasis, a 70-acre gated plotted development on Doddaballapura–Devanahalli Road, about 15 minutes from Kempegowda International Airport. RERA registered. Build to your own design inside a layout with a clubhouse, parks and internal roads.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 13.2551, lng: 77.6903 } },
  { seedKey: 'prestige-great-acres-plot', title: 'Villa Plot in Prestige Great Acres', locality: 'Sarjapur Road', price: 22000000, type: 'Plot', beds: 0, baths: 0, area: 1615, plotArea: 1615, facing: 'West', corner: false, gated: true,
    purpose: 'sale', dev: 'Prestige Group', badge: 'RERA Registered', badgeColor: 'blue', featured: true, images: rot(PLOT_IMGS, 1), photoNote: REP,
    specs: { plotArea: 1615, facing: 'West', gated: 'Yes', corner: 'No', rera: 'PRM/KA/RERA/1251/308/PR/210824/004289', ownership: 'Freehold', availability: 'Immediate', project: 'Prestige Great Acres' },
    amenities: ['Gated layout', 'Clubhouse', 'Sports hub', 'Jogging track', 'Amphitheatre', 'Landscaped gardens', 'Underground utilities', '24×7 security'],
    desc: 'Ready 1,615 sq ft west-facing plot in Prestige Great Acres, the 80-acre plotted enclave inside The Prestige City township on Sarjapur Road (Yamare village). Possession is immediate — the layout is complete and homes are already coming up around it.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 12.858, lng: 77.783 } },
  { seedKey: 'godrej-reserve-plot', title: '30×60 Plot in Godrej Reserve', locality: 'Devanahalli', price: 15300000, type: 'Plot', beds: 0, baths: 0, area: 1800, plotArea: 1800, gated: true,
    purpose: 'sale', dev: 'Godrej Properties', badge: 'RERA Registered', badgeColor: 'blue', images: rot(PLOT_IMGS, 2), photoNote: REP,
    specs: { plotArea: 1800, dimensions: '30 x 60', breadth: 30, length: 60, gated: 'Yes', rera: 'PRM/KA/RERA/1250/303/PR/181122/002158', ownership: 'Freehold', availability: 'Immediate', project: 'Godrej Reserve' },
    amenities: ['Gated layout', 'Forest trail', 'Clubhouse', 'Avenue trees', 'Kids play area', 'Paved roads', '24×7 security'],
    desc: '1,800 sq ft plot in Godrej Reserve, Godrej Properties’ forest-themed plotted township between the airport and Nandi Hills — around 10 plots per acre across 92 acres, with an Afforestt-planted forest at its centre. Ask us for the facing and exact plot number available.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 13.236, lng: 77.668 } },
  { seedKey: 'godrej-woodland-plot', title: '30×30 Plot in Godrej Woodland', locality: 'Hoskote', price: 6210000, type: 'Plot', beds: 0, baths: 0, area: 900, plotArea: 900, gated: true,
    purpose: 'sale', dev: 'Godrej Properties', badge: 'Verified Listing', badgeColor: 'green', images: rot(PLOT_IMGS, 3), photoNote: REP,
    specs: { plotArea: 900, dimensions: '30 x 30', breadth: 30, length: 30, gated: 'Yes', ownership: 'Freehold', availability: 'Under development', project: 'Godrej Woodland' },
    amenities: ['Gated layout', 'Clubhouse', 'Avenue trees', 'Park', 'Paved roads', 'Security'],
    desc: 'Compact 900 sq ft (30×30) cottage plot in Godrej Woodland near Hoskote off Old Madras Road — a forest-themed plotted development with thousands of native trees. A low-entry way to own land from a top developer in East Bangalore.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 13.072, lng: 77.798 } },
  { seedKey: 'adarsh-palm-acres-villa', title: '4 BHK Villa in Adarsh Palm Acres', locality: 'Bagalur', price: 48900000, type: 'Villa', beds: 4, baths: 4, area: 3546, facing: 'North-East', gated: true,
    purpose: 'sale', dev: 'Adarsh Developers', badge: 'Premium Listing', badgeColor: 'gold', featured: true, images: rot(VILLA_IMGS, 0), photoNote: REP,
    specs: { facing: 'North-East', totalFloors: 'G+1', gated: 'Yes', garden: 'Yes', furnish: 'Unfurnished', availability: 'Ready to move', age: '1–5 years', parking: '2 covered', project: 'Adarsh Palm Acres' },
    amenities: ['Private garden', 'Clubhouse', 'Swimming pool', 'Gym', 'Zen garden', 'Kids play area', 'Power backup', '24×7 security'],
    desc: 'North-east facing 4 BHK villa (3,546 sq ft built-up) in Adarsh Palm Acres, a gated villa community at Huttanahalli on Bagalur Main Road, North Bangalore. Vaastu-compliant G+1 home with a private garden, ready to move in.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 13.129, lng: 77.662 } },
  { seedKey: 'adarsh-palm-retreat-villa', title: '4 BHK Villa in Adarsh Palm Retreat', locality: 'Bellandur', price: 75000000, type: 'Villa', beds: 4, baths: 4, area: 5900, facing: 'East', gated: true,
    purpose: 'sale', dev: 'Adarsh Developers', badge: 'Verified Listing', badgeColor: 'green', images: rot(VILLA_IMGS, 2), photoNote: REP,
    specs: { carpetArea: 4500, facing: 'East', gated: 'Yes', garden: 'Yes', otherRooms: ['Servant room'], availability: 'Ready to move', project: 'Adarsh Palm Retreat' },
    amenities: ['Private garden', 'Clubhouse', 'Swimming pool', 'Sports facility', 'CCTV', 'Power backup', '24×7 security'],
    desc: 'East-facing 4 BHK villa with 5,900 sq ft built-up (4,500 sq ft carpet) and a servant room, in Adarsh Palm Retreat — the 110-acre red-roofed villa community near the Intel campus on the Outer Ring Road, Bellandur.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 12.925, lng: 77.692 } },
  { seedKey: 'te-after-the-rain-villa', title: '4 BHK Villa in Total Environment After The Rain', locality: 'Yelahanka', price: 130000000, type: 'Villa', beds: 4, baths: 5, area: 5120, gated: true,
    purpose: 'sale', dev: 'Total Environment', badge: 'Premium Listing', badgeColor: 'gold', images: rot(VILLA_IMGS, 4), photoNote: REP,
    specs: { gated: 'Yes', garden: 'Yes', availability: 'Ready to move', project: 'Total Environment After The Rain' },
    amenities: ['Private garden', 'Clubhouse', 'Swimming pool', 'Sports facility', 'Kids area', 'CCTV', '24×7 security'],
    desc: '5,120 sq ft 4 BHK villa in Total Environment’s After The Rain at Bettahalsoor, off Bellary Road near Yelahanka — the developer’s signature green-roofed, garden-wrapped homes, a short drive from the airport.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 13.155, lng: 77.618 } },
];

// Projects the client asked us to add (details and images from the developer's brochure)
const SG = '/media/projects/signature-grande';
export const CLIENT_PROJECTS = [
  { seedKey: 'signature-grande-huskur', title: 'Signature Grande Villa Plots, Huskur', locality: 'Huskur', price: 0, priceOnRequest: true, type: 'Plot', beds: 0, baths: 0,
    area: 1500, plotArea: 1500, approval: 'HPA (Hoskote)', gated: true, purpose: 'sale', dev: 'Signature Properties', badge: 'RERA Registered', badgeColor: 'blue', featured: true,
    images: [`${SG}/cover.jpg`, `${SG}/master-plan.jpg`, `${SG}/perspective.jpg`, `${SG}/location-map.jpg`, 'https://cdn-projects-gharpe.b-cdn.net/signature-grande-bangalore/image/cover-image.png'],
    photoNote: 'Images from the developer’s brochure', brochure: `${SG}/Signature-Grande-brochure.pdf`,
    specs: { plotArea: 1500, dimensions: '30 x 50', breadth: 30, length: 50, gated: 'Yes', approval: 'HPA (Hoskote)', rera: 'PRM/KA/RERA/1251/446/PR/190307/002485',
      availability: 'Immediate', project: 'Signature Grande', layoutApproval: 'HPA/LAO/16/2017-18 dated 01-01-2019', totalPlots: 88 },
    amenities: ['Black-top roads', 'Water points', 'Underground electric lines', 'Street lighting', 'STP', 'Park', 'Amphitheatre', 'Multi court', 'Half basketball court',
      'Outdoor gym', 'Children’s play area', 'Walking / jogging track', 'Sand-bed walking track', 'Gazebo', 'Party / yoga lawn'],
    desc: 'Signature Grande is a gated layout of 88 villa plots at Huskur, off Old Madras Road in East Bangalore, by Signature Properties. Most plots are 30×50 (1,500 sq ft), with a few larger asymmetrical corner sites. An avenue of trees separates the homes from a small commercial strip, and a landscaped park runs the length of the layout with a multi court, half basketball court, outdoor gym, children’s play area, gazebo, jogging track and a party / yoga lawn.\n\nThe layout is approved by the Hoskote Planning Authority (HPA/LAO/16/2017-18, 1 January 2019) and RERA registered. Roads are black-topped, with underground electric lines, street lighting, water points and an STP already in place. It is about 8 km from Whitefield railway station, 10 km from K.R. Puram and 28 km from the airport, close to Brigade Signature Towers and ITPL, Vibgyor and Baldwin schools, and Vydehi and Narayana hospitals.',
    agent: { name: 'Eeloka Team', company: 'Eeloka Realty' }, location: { lat: 13.0355, lng: 77.7475 } },
];

/* ── The client's project list (Dec 2026) ─────────────────────────────────────
   From this batch on, the site shows ONLY these. Facts come from the RERA numbers
   in the client's table plus public portals (Housiey, Square Yards, HomeBazaar,
   Housing.com, Homz N Space); prices are "starting from" and change often.
   Photos are developer renders served by the portals' image CDNs. */
const IKG = (id) => `https://ik.imagekit.io/sjnshacs8/propertygallery/${id}.webp`;
const EELOKA = { name: 'Eeloka Team', company: 'Eeloka Realty' };
const RENDERS = 'Artist’s impressions from the developer';

export const CLIENT_PROJECTS_DEC26 = [
  { seedKey: 'purva-horizon', title: 'Purva Horizon', locality: 'Hennur Main Road', type: 'Apartment', purpose: 'sale',
    price: 30100000, priceMax: 40500000, beds: 3, baths: 3, area: 2000, dev: 'Puravankara', badge: 'RERA Registered', badgeColor: 'blue', featured: true, isNewLaunch: true,
    images: [IKG('6b0e5f83e9bc2_purva-horizon-elevation'), IKG('6b0e5f9046356_purva-horizon-elevation2'), IKG('6b0e5fba4d1e1_purva-horizon-tower-image'), IKG('6b0e5fb21e8a8_purva-horizon-project-entrance-view'), IKG('6b0e5fa15eaa9_purva-horizon-living-room'), IKG('6b0e5f9c61490_purva-horizon-bedroom'), IKG('6b0e5fa9a8afc_purva-horizon-kitchen')],
    photoNote: RENDERS,
    specs: { configs: '3, 3.5 & 4.5 BHK', sizeRange: '2,000 – 2,700 sq ft', landArea: '~3 acres (82% open space)', towers: '1 tower, 2 wings · 3B + G + 24 floors', units: 192, possession: 'September 2031',
      rera: 'PRM/KA/RERA/1251/309/PR/251126/009131', availability: 'Under construction', project: 'Purva Horizon' },
    amenities: ['Clubhouse', 'Swimming pool', 'Gym', 'Indoor games', 'Outdoor sports courts', 'Kids play area', 'Landscaped gardens', 'Basement parking', '24×7 security'],
    desc: 'Purva Horizon is Puravankara’s new luxury tower on Hennur Main Road (Kalyan Nagar side), close to the Outer Ring Road. 192 large homes — 3, 3.5 and 4.5 BHK (the bigger ones with a staff room) — in a single 24-storey tower with two wings on about 3 acres, with over 80% of the land kept open. Earlier marketed as Purva Codename Hennur. About 2.5 km from Manyata Tech Park.',
    agent: EELOKA, location: { lat: 13.0300, lng: 77.6380 } },

  { seedKey: 'purva-northern-lights', title: 'Northern Lights by Puravankara', locality: 'Bagalur', type: 'Apartment', purpose: 'sale',
    price: 14000000, priceMax: 49400000, beds: 2, baths: 2, area: 1097, dev: 'Puravankara', badge: 'RERA Registered', badgeColor: 'blue', featured: true, isNewLaunch: true,
    images: [IKG('6a8c37de9e340_purva-northern-lights-elevation'), IKG('6a8c37f7d58db_purva-northern-lights-tower-image'), IKG('6a8c38514b9bd_purva-northern-lights-project-entrance-view'), IKG('6a8c3810e0db0_purva-northern-lights-swimming-pool'), IKG('6a8c3845af760_purva-northern-lights-tower-entrance-lobby'), IKG('6a8c384091c2c_purva-northern-lights-living-room'), IKG('6a8c3856a96f1_purva-northern-lights-kitchen')],
    photoNote: RENDERS,
    specs: { configs: '1 to 4.5 BHK', sizeRange: '1,097 – 4,131 sq ft', landArea: '24.59 acres (~77% open space)', towers: '8 towers in 3 phases', units: 2973, possession: 'December 2029 (Phase 1)',
      rera: 'PRM/KA/RERA/1251/309/PR/120326/008523 (Phase 1)', availability: 'Under construction', project: 'Northern Lights by Puravankara | KVN' },
    amenities: ['Two clubhouses (~1 lakh sq ft)', '80+ amenities', 'Swimming pools', 'Gym', 'Sports courts', 'Jogging track', 'Kids play area', 'Retail spaces', '24×7 security'],
    desc: 'Northern Lights by Puravankara | KVN is a 24.59-acre township in the KIADB Aerospace & Hardware Park belt on Bagalur Road, North Bengaluru — about 20 minutes from the airport. 2,973 homes across 8 towers in three phases, from 1 BHK to 4.5 BHK duplexes, with around 77% open space and two clubhouses. Phase 1 is registered under the RERA number above; phases 2 and 3 have their own registrations (…/008524 and …/008525).',
    agent: EELOKA, location: { lat: 13.1535, lng: 77.6700 } },

  { seedKey: 'assetz-zen-sato', title: 'Assetz Zen & Sato', locality: 'Bagalur Main Road, Yelahanka', type: 'Apartment', purpose: 'sale',
    price: 29500000, priceMax: 39000000, beds: 3, baths: 3, area: 2159, dev: 'Assetz Property Group', badge: 'RERA Registered', badgeColor: 'blue', featured: true, isNewLaunch: true,
    images: [IKG('6a69c9fad6ba0_assetz-zen--sato-elevation'), IKG('6a69ca0a7bbf7_assetz-zen--sato-elevation3'), IKG('6a69ca44dedf1_assetz-zen--sato-tower-entrance-view'), IKG('6a69ca1f96dc6_assetz-zen--sato-outdoor-ameneties2'), IKG('6a69ca2dc1b1b_assetz-zen--sato-indoor-ameneties'), IKG('6a69ca5b0c072_assetz-zen--sato-dining-area'), IKG('6a69ca17dcb74_assetz-zen--sato-bedroom')],
    photoNote: RENDERS,
    specs: { configs: '3 & 4 BHK', sizeRange: '2,159 – 2,955 sq ft', landArea: '~7 acres', towers: '4 towers · 2B + G + 14 floors', units: 412, possession: '2030',
      rera: 'PRM/KA/RERA/1251/472/PR/080525/007728', availability: 'Under construction', project: 'Assetz Zen & Sato' },
    amenities: ['Japanese-themed landscape', 'Clubhouse', 'Swimming pool', 'Gym', 'Indoor games', 'Outdoor amenities', 'Kids play area', '24×7 security'],
    desc: 'Assetz Zen & Sato is a Japanese-themed community on Sathanur–Bagalur Main Road, Yelahanka: 412 large 3 and 4 BHK homes in four 14-storey towers on about 7 acres. Around 750 m from the Yelahanka Country Club, 1.4 km from Reva University and 2.6 km from the upcoming Bagalur Cross metro station.',
    agent: EELOKA, location: { lat: 13.1010, lng: 77.6280 } },

  { seedKey: 'assetz-mizu-ki', title: 'Assetz Mizu & Ki', locality: 'Bileshivale, off Hennur Main Road', type: 'Villa', purpose: 'sale',
    price: 38000000, beds: 4, baths: 4, area: 3070, dev: 'Assetz Property Group', badge: 'RERA Registered', badgeColor: 'blue', featured: true, isNewLaunch: true,
    images: [IKG('6a7abc0535ed2_assetz-mizu--ki-elevation'), IKG('6a7abcd74beda_assetz-mizu--ki-project-entrance-view'), IKG('6a7abcca69349_assetz-mizu--ki-outdoor-ameneties2'), IKG('6a7abc1081b68_assetz-mizu--ki-outdoor-ameneties'), IKG('6a7abcd144971_assetz-mizu--ki-outdoor-ameneties3'), IKG('6a7abcdfe9a9e_assetz-mizu--ki-swimming-pool')],
    photoNote: RENDERS,
    specs: { typeLabel: 'Villament', configs: '4 BHK villaments', sizeRange: '3,070 – 3,538 sq ft', landArea: '~8.2 acres', towers: '12 low-rise blocks · B + G + 4', units: 188, possession: 'December 2030',
      rera: 'PRM/KA/RERA/1251/446/PR/070826/008862', availability: 'Under construction', project: 'Assetz Mizu & Ki' },
    amenities: ['~18,000 sq ft clubhouse', 'Swimming pool', 'Open gym', 'Amphitheatre', 'Yoga zone', 'Landscaped greens', 'Kids play area', '24×7 security'],
    desc: 'Assetz Mizu & Ki is a low-density villament community off Hennur Main Road (Bileshivale – Chikkagubbi): just 188 four-bedroom homes in 12 low-rise blocks on about 8.2 acres, with garden and open-terrace formats and an ~18,000 sq ft clubhouse. About 2.9 km from Bhartiya Mall and 3.7 km from Thanisandra Main Road.',
    agent: EELOKA, location: { lat: 13.0560, lng: 77.6690 } },

  { seedKey: 'livingwalls-true-north', title: 'True North by Livingwalls', locality: 'Hennur', type: 'Apartment', purpose: 'sale',
    price: 17100000, priceMax: 49000000, beds: 2, baths: 2, area: 1471, dev: 'Livingwalls', badge: 'RERA Registered', badgeColor: 'blue', featured: true,
    images: ['https://imgcdn.houssed.com/assets/Files/Projects/152480/Project%20Image/1-1767930829.webp', 'https://imgcdn.houssed.com/assets/Files/Projects/152480/Amenities/010-7-1767930914.webp', 'https://imgcdn.houssed.com/assets/Files/Projects/152480/Sample%20Apartment/2-1767930922.webp', 'https://imgcdn.houssed.com/assets/Files/Projects/152480/Location/map-1767930928.webp'],
    photoNote: RENDERS,
    specs: { configs: '2, 3, 3.5 & 4 BHK', sizeRange: '1,471 – 3,484 sq ft', landArea: '~3 acres', towers: '2 towers · 3B + G + 31 floors', units: 306, possession: 'June 2028',
      rera: 'PRM/KA/RERA/1251/446/PR/050824/006961', availability: 'Under construction', project: 'True North by Livingwalls' },
    amenities: ['Private terrace gardens (select homes)', 'Clubhouse', 'Swimming pool', 'Squash court', 'Yoga studio', 'Gym', 'Kids play area', '24×7 security'],
    desc: 'True North by Livingwalls (VDB Infra & Realty) is a two-tower, 31-storey project on Hennur–Bagalur Main Road with 306 homes on about 3 acres — 2, 3, 3.5 and 4 BHK, some with private terrace gardens. It is the earliest to complete in this list, with RERA possession in June 2028, and is close to the Manyata and Wipro office hubs.',
    agent: EELOKA, location: { lat: 13.0560, lng: 77.6500 } },

  { seedKey: 'prestige-avon', title: 'Prestige Avon', locality: 'Thanisandra Main Road', type: 'Apartment', purpose: 'sale',
    price: 17300000, priceMax: 27800000, beds: 2, baths: 2, area: 1306, dev: 'Prestige Group', badge: 'RERA Registered', badgeColor: 'blue', featured: true, isNewLaunch: true,
    images: [IKG('6a82f6a6f3696_prestige-avon-elevation'), IKG('6a82f6c6d3ba2_prestige-avon-front-view'), IKG('6a82f6af1985c_prestige-avon-swimming-pool'), IKG('6a82f6ba24814_prestige-avon-outdoor-ameneties'), IKG('6a82f6b3aad24_prestige-avon-living-room')],
    photoNote: RENDERS,
    specs: { configs: '2 & 3 BHK', sizeRange: '1,306 – 2,157 sq ft', landArea: '~3.3 acres', towers: '3 towers · 3B + G + 18–25 floors', units: 260, possession: 'December 2030',
      rera: 'PRM/KA/RERA/1251/309/PR/131126/009097', availability: 'Under construction', project: 'Prestige Avon' },
    amenities: ['Clubhouse', 'Swimming pool', 'Kids pool', 'Outdoor gym', 'Play court', 'Yoga lawn', 'Kids play area', 'Basement parking', '24×7 security'],
    desc: 'Prestige Avon is Prestige Group’s new launch at Bellahalli on Thanisandra Main Road: 260 homes in 2 and 3 BHK formats across three towers on about 3.3 acres. It is 450 m from Kogilu Main Road, 2.7 km from Bhartiya Mall and 2.9 km from the Airport Road, with quick access to Manyata Tech Park and the Outer Ring Road.',
    agent: EELOKA, location: { lat: 13.0880, lng: 77.6330 } },

  { seedKey: 'jade-melodies-of-north', title: 'Melodies of North', locality: 'Rajanukunte – Kakolu, off Yelahanka', type: 'Plot', purpose: 'sale',
    price: 0, priceOnRequest: true, beds: 0, baths: 0, area: 945, plotArea: 945, dev: 'Jade Infra Projects', badge: 'RERA Registered', badgeColor: 'blue', featured: true,
    images: ['https://img-db.homes247.in/images/uploadPropertyImgs/Jade_Melodies_Of_North_GALLERY_14112026_123559_6bc44a.webp', 'https://img-db.homes247.in/images/uploadPropertyImgs/Jade_Melodies_Of_North_GALLERY_14112026_123634_e29533.webp', 'https://img-db.homes247.in/images/uploadPropertyImgs/Jade_Melodies_Of_North_GALLERY_14112026_123700_cf3738.webp', 'https://img-db.homes247.in/images/uploadPropertyImgs/Jade_Melodies_Of_North_GALLERY_14112026_123727_ba31e1.webp', 'https://img-db.homes247.in/images/uploadPropertyImgs/Jade_Melodies_Of_North_GALLERY_14112026_123804_ec0574.webp', 'https://img-db.homes247.in/images/uploadPropertyImgs/Jade_Melodies_Of_North_GALLERY_14112026_123844_924197.webp'],
    photoNote: 'Images from the developer’s marketing material',
    specs: { configs: 'Residential plots', sizeRange: '945 – 2,499 sq ft', units: 328, possession: 'September 2027', rera: 'PRM/KA/RERA/1251/472/PR/310125/007468', availability: 'Under development', project: 'Melodies of North' },
    amenities: ['Garden', 'Jogging track', 'Water supply', 'Power backup', 'Rainwater harvesting', 'Sewage treatment', 'CCTV', 'Car parking'],
    desc: 'Melodies of North by Jade Infra Projects is a RERA-registered plotted development at Kakolu, near Rajanukunte off Yelahanka in North Bengaluru. Plots range from about 945 to 2,499 sq ft. Karnataka RERA lists it as a plotted development with completion due by 30 September 2027. Ask us for current availability, plot sizes and prices.',
    agent: EELOKA, location: { lat: 13.1560, lng: 77.5560 } },

  // RERA not yet obtained: kept PAUSED (hidden from the website). Projects can't be advertised or marketed
  // before RERA registration — switch it to Live in Admin → Properties once the number is issued.
  { seedKey: 'assetz-twinlake-city', title: 'Assetz Twinlake City', locality: 'Horamavu – Kalkere', type: 'Apartment', purpose: 'sale', status: 'paused',
    price: 28200000, priceMax: 38000000, beds: 3, baths: 3, area: 2090, dev: 'Assetz Property Group', badge: 'RERA pending', badgeColor: 'gray', isNewLaunch: true,
    images: [IKG('6ae8703a2dca5_assetz-twin-lake-city-elevation'), IKG('6ae87068c5298_assetz-twin-lake-city-project-entrance-view'), IKG('6ae87077195af_assetz-twin-lake-city-outdoor-ameneties'), IKG('6ae87062eb08c_assetz-twin-lake-city-amenities')],
    photoNote: RENDERS,
    specs: { configs: '3 & 4 BHK', sizeRange: '2,090 – 2,844 sq ft (carpet)', landArea: '~21 acres', towers: '6 high-rise towers', units: 1220, availability: 'Upcoming — RERA registration pending', project: 'Assetz Twinlake City' },
    amenities: ['~70,000 sq ft clubhouse', 'Two lakes alongside (Kalkere & Maragondanahalli)', '~86% open space', 'Swimming pool', 'Gym', 'Sports courts', 'Jogging track', 'Kids play area'],
    desc: 'Assetz Twinlake City is a planned 21-acre community of 3 and 4 BHK homes at Kalkere, Horamavu, off Hennur Road, between Kalkere Lake and Maragondanahalli Lake. About 4 km from the Outer Ring Road, 6 km from K.R. Puram and 8 km from Manyata Tech Park. RERA registration is yet to be obtained.',
    agent: EELOKA, location: { lat: 13.0330, lng: 77.6810 } },
];

export default PROPERTIES;
