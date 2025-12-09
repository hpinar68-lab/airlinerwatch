-- Seed Data for AirlinerWatch
-- 50+ Aviation News Sources

INSERT INTO sources (name, slug, url, rss_url, is_active) VALUES
-- Major Aviation News Sites
('Simple Flying', 'simple-flying', 'https://simpleflying.com', 'https://simpleflying.com/feed/', true),
('The Points Guy', 'the-points-guy', 'https://thepointsguy.com', 'https://thepointsguy.com/feed/', true),
('One Mile at a Time', 'one-mile-at-a-time', 'https://onemileatatime.com', 'https://onemileatatime.com/feed/', true),
('View from the Wing', 'view-from-the-wing', 'https://viewfromthewing.com', 'https://viewfromthewing.com/feed/', true),
('Cranky Flier', 'cranky-flier', 'https://crankyflier.com', 'https://crankyflier.com/feed/', true),
('AirlineGeeks', 'airlinegeeks', 'https://airlinegeeks.com', 'https://airlinegeeks.com/feed/', true),
('Airways Magazine', 'airways-magazine', 'https://airwaysmag.com', 'https://airwaysmag.com/feed/', true),
('FlightGlobal', 'flightglobal', 'https://www.flightglobal.com', 'https://www.flightglobal.com/rss', true),
('Aviation Week', 'aviation-week', 'https://aviationweek.com', 'https://aviationweek.com/rss.xml', true),
('Air Current', 'air-current', 'https://theaircurrent.com', 'https://theaircurrent.com/feed/', true),

-- Airline-Specific News
('Live and Let''s Fly', 'live-and-lets-fly', 'https://liveandletsfly.com', 'https://liveandletsfly.com/feed/', true),
('Paddle Your Own Kanoo', 'paddle-your-own-kanoo', 'https://www.paddleyourownkanoo.com', 'https://www.paddleyourownkanoo.com/feed/', true),
('God Save the Points', 'god-save-the-points', 'https://godsavethepoints.com', 'https://godsavethepoints.com/feed/', true),
('Mainly Miles', 'mainly-miles', 'https://mainlymiles.com', 'https://mainlymiles.com/feed/', true),
('Head for Points', 'head-for-points', 'https://www.headforpoints.com', 'https://www.headforpoints.com/feed/', true),
('Frequent Miler', 'frequent-miler', 'https://frequentmiler.com', 'https://frequentmiler.com/feed/', true),
('Prince of Travel', 'prince-of-travel', 'https://princeoftravel.com', 'https://princeoftravel.com/feed/', true),
('Upgraded Points', 'upgraded-points', 'https://upgradedpoints.com', 'https://upgradedpoints.com/feed/', true),
('The Flight Deal', 'the-flight-deal', 'https://www.theflightdeal.com', 'https://www.theflightdeal.com/feed/', true),
('Secret Flying', 'secret-flying', 'https://www.secretflying.com', 'https://www.secretflying.com/feed/', true),

-- Aviation Industry News
('ch-aviation', 'ch-aviation', 'https://www.ch-aviation.com', 'https://www.ch-aviation.com/rss/news', true),
('Aviation International News', 'aviation-international-news', 'https://www.ainonline.com', 'https://www.ainonline.com/rss.xml', true),
('Skift Airline Weekly', 'skift-airline-weekly', 'https://skift.com/airline-weekly/', 'https://skift.com/feed/', true),
('CAPA', 'capa', 'https://centreforaviation.com', 'https://centreforaviation.com/rss', true),
('Cirium', 'cirium', 'https://www.cirium.com', 'https://www.cirium.com/feed/', true),
('Routes Online', 'routes-online', 'https://www.routesonline.com', 'https://www.routesonline.com/rss/', true),
('Anna Aero', 'anna-aero', 'https://www.anna.aero', 'https://www.anna.aero/feed/', true),
('Airline Weekly', 'airline-weekly', 'https://airlineweekly.com', 'https://airlineweekly.com/feed/', true),

-- Manufacturer & Technology
('Boeing', 'boeing', 'https://www.boeing.com', 'https://www.boeing.com/rss/news/', true),
('Airbus', 'airbus', 'https://www.airbus.com', 'https://www.airbus.com/feed/', true),
('Leeham News', 'leeham-news', 'https://leehamnews.com', 'https://leehamnews.com/feed/', true),
('Aviation Today', 'aviation-today', 'https://www.aviationtoday.com', 'https://www.aviationtoday.com/feed/', true),
('Runway Girl Network', 'runway-girl-network', 'https://runwaygirlnetwork.com', 'https://runwaygirlnetwork.com/feed/', true),

-- Safety & Operations
('AVweb', 'avweb', 'https://www.avweb.com', 'https://www.avweb.com/rss/', true),
('Aviation Safety Network', 'aviation-safety-network', 'https://aviation-safety.net', 'https://aviation-safety.net/rss/', true),
('The Aviation Herald', 'aviation-herald', 'https://avherald.com', NULL, true),
('FlightAware', 'flightaware', 'https://flightaware.com', 'https://flightaware.com/news/rss/', true),
('Flightradar24 Blog', 'flightradar24', 'https://www.flightradar24.com/blog', 'https://www.flightradar24.com/blog/feed/', true),

-- Regional Aviation
('Australian Aviation', 'australian-aviation', 'https://australianaviation.com.au', 'https://australianaviation.com.au/feed/', true),
('European Aviation', 'european-aviation', 'https://european-aviation.com', 'https://european-aviation.com/feed/', true),
('Asia Aviation', 'asia-aviation', 'https://www.asianaviation.com', 'https://www.asianaviation.com/feed/', true),
('ATW Online', 'atw-online', 'https://atwonline.com', 'https://atwonline.com/rss.xml', true),

-- Business Aviation
('Business Jet Traveler', 'business-jet-traveler', 'https://bjtonline.com', 'https://bjtonline.com/feed/', true),
('Corporate Jet Investor', 'corporate-jet-investor', 'https://corporatejetinvestor.com', 'https://corporatejetinvestor.com/feed/', true),
('Private Jet Card Comparisons', 'private-jet-card', 'https://privatejetcardcomparisons.com', 'https://privatejetcardcomparisons.com/feed/', true),

-- Enthusiast & Spotting
('Airline Reporter', 'airline-reporter', 'https://www.airlinereporter.com', 'https://www.airlinereporter.com/feed/', true),
('NYCAviation', 'nycaviation', 'https://nycaviation.com', 'https://nycaviation.com/feed/', true),
('Airport Spotting', 'airport-spotting', 'https://www.airport-spotting.com', 'https://www.airport-spotting.com/feed/', true),
('JetPhotos News', 'jetphotos', 'https://www.jetphotos.com', 'https://www.jetphotos.com/rss/news', true),
('Planespotters.net', 'planespotters', 'https://www.planespotters.net', 'https://www.planespotters.net/rss/news', true),

-- Cargo & Logistics
('Air Cargo World', 'air-cargo-world', 'https://aircargoworld.com', 'https://aircargoworld.com/feed/', true),
('Freightwaves', 'freightwaves', 'https://www.freightwaves.com', 'https://www.freightwaves.com/feed/', true),
('Cargo Facts', 'cargo-facts', 'https://cargofacts.com', 'https://cargofacts.com/feed/', true),

-- General Travel with Aviation Focus
('Travel + Leisure', 'travel-leisure', 'https://www.travelandleisure.com', 'https://www.travelandleisure.com/syndication/rss', true),
('Conde Nast Traveler', 'conde-nast-traveler', 'https://www.cntraveler.com', 'https://www.cntraveler.com/feed/rss', true),
('Travel Weekly', 'travel-weekly', 'https://www.travelweekly.com', 'https://www.travelweekly.com/rss', true),
('Skyscanner News', 'skyscanner', 'https://www.skyscanner.com', 'https://www.skyscanner.com/news/feed/', true)

ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  url = EXCLUDED.url,
  rss_url = EXCLUDED.rss_url,
  updated_at = NOW();
