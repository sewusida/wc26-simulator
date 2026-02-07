import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Calendar, Landmark, MapPin, Medal, RotateCcw, Shuffle, Sparkles, Trophy, Users, Watch } from "lucide-react";

const GROUPS = {
  A: ["Mexico", "South Africa", "Korea Republic", "UEFA Playoff D"],
  B: ["Canada", "UEFA Playoff A", "Qatar", "Switzerland"],
  C: ["Brazil", "Morocco", "Haiti", "Scotland"],
  D: ["USA", "Paraguay", "Australia", "UEFA Playoff C"],
  E: ["Germany", "Curaçao", "Côte d'Ivoire", "Ecuador"],
  F: ["Netherlands", "Japan", "UEFA Playoff B", "Tunisia"],
  G: ["Belgium", "Egypt", "IR Iran", "New Zealand"],
  H: ["Spain", "Cabo Verde", "Uruguay", "Saudi Arabia"],
  I: ["France", "Senegal", "Norway", "FIFA Playoff 2"],
  J: ["Argentina", "Algeria", "Austria", "Jordan"],
  K: ["Portugal", "Uzbekistan", "Colombia", "FIFA Playoff 1"],
  L: ["England", "Croatia", "Ghana", "Panama"],
};

const VENUES = [
  { id: "atl", city: "Atlanta, GA", stadium: "Mercedes-Benz Stadium", fifaName: "Atlanta Stadium", capacity: 75000, lat: 33.749, lon: -84.388, tz: "America/New_York" },
  { id: "bos", city: "Boston (Foxborough), MA", stadium: "Gillette Stadium", fifaName: "Boston Stadium", capacity: 65000, lat: 42.0909, lon: -71.2643, tz: "America/New_York" },
  { id: "dal", city: "Dallas (Arlington), TX", stadium: "AT&T Stadium", fifaName: "Dallas Stadium", capacity: 94000, lat: 32.7767, lon: -96.797, tz: "America/Chicago" },
  { id: "hou", city: "Houston, TX", stadium: "NRG Stadium", fifaName: "Houston Stadium", capacity: 72000, lat: 29.7604, lon: -95.3698, tz: "America/Chicago" },
  { id: "kc", city: "Kansas City, MO", stadium: "GEHA Field at Arrowhead Stadium", fifaName: "Kansas City Stadium", capacity: 73000, lat: 39.0997, lon: -94.5786, tz: "America/Chicago" },
  { id: "la", city: "Los Angeles (Inglewood), CA", stadium: "SoFi Stadium", fifaName: "Los Angeles Stadium", capacity: 70000, lat: 33.9535, lon: -118.3392, tz: "America/Los_Angeles" },
  { id: "mia", city: "Miami Gardens, FL", stadium: "Hard Rock Stadium", fifaName: "Miami Stadium", capacity: 65000, lat: 25.7617, lon: -80.1918, tz: "America/New_York" },
  { id: "nynj", city: "New York / New Jersey (East Rutherford)", stadium: "MetLife Stadium", fifaName: "New York New Jersey Stadium", capacity: 82500, lat: 40.7128, lon: -74.006, tz: "America/New_York" },
  { id: "phi", city: "Philadelphia, PA", stadium: "Lincoln Financial Field", fifaName: "Philadelphia Stadium", capacity: 69000, lat: 39.9526, lon: -75.1652, tz: "America/New_York" },
  { id: "sfb", city: "San Francisco Bay Area (Santa Clara)", stadium: "Levi's Stadium", fifaName: "San Francisco Bay Area Stadium", capacity: 71000, lat: 37.3382, lon: -121.8863, tz: "America/Los_Angeles" },
  { id: "sea", city: "Seattle, WA", stadium: "Lumen Field", fifaName: "Seattle Stadium", capacity: 69000, lat: 47.6062, lon: -122.3321, tz: "America/Los_Angeles" },
  { id: "tor", city: "Toronto, ON", stadium: "BMO Field", fifaName: "Toronto Stadium", capacity: 45736, lat: 43.6532, lon: -79.3832, tz: "America/Toronto" },
  { id: "van", city: "Vancouver, BC", stadium: "BC Place", fifaName: "Vancouver Stadium", capacity: 54500, lat: 49.2827, lon: -123.1207, tz: "America/Vancouver" },
  { id: "gdl", city: "Guadalajara, JAL", stadium: "Estadio Akron", fifaName: "Guadalajara Stadium", capacity: 48000, lat: 20.6597, lon: -103.3496, tz: "America/Mexico_City" },
  { id: "mex", city: "Mexico City", stadium: "Estadio Azteca", fifaName: "Mexico City Stadium", capacity: 83000, lat: 19.4326, lon: -99.1332, tz: "America/Mexico_City" },
  { id: "mty", city: "Monterrey, NL", stadium: "Estadio BBVA", fifaName: "Monterrey Stadium", capacity: 53000, lat: 25.6866, lon: -100.3161, tz: "America/Monterrey" },
];

const MATCHES = [
  { id: "m1", datetimeUTC: "2026-06-11T19:00:00Z", venueId: "mex", home: "Mexico", away: "South Africa", stage: "Group", group: "A" },
  { id: "m2", datetimeUTC: "2026-06-12T02:00:00Z", venueId: "gdl", home: "Korea Republic", away: "UEFA Playoff D", stage: "Group", group: "A" },
  { id: "m3", datetimeUTC: "2026-06-12T19:00:00Z", venueId: "tor", home: "Canada", away: "UEFA Playoff A", stage: "Group", group: "B" },
  { id: "m4", datetimeUTC: "2026-06-13T01:00:00Z", venueId: "la", home: "USA", away: "Paraguay", stage: "Group", group: "D" },
  { id: "m5", datetimeUTC: "2026-06-13T19:00:00Z", venueId: "sfb", home: "Qatar", away: "Switzerland", stage: "Group", group: "B" },
  { id: "m6", datetimeUTC: "2026-06-13T22:00:00Z", venueId: "nynj", home: "Brazil", away: "Morocco", stage: "Group", group: "C" },
  { id: "m7", datetimeUTC: "2026-06-14T01:00:00Z", venueId: "bos", home: "Haiti", away: "Scotland", stage: "Group", group: "C" },
  { id: "m8", datetimeUTC: "2026-06-14T04:00:00Z", venueId: "van", home: "Australia", away: "UEFA Playoff C", stage: "Group", group: "D" },
  { id: "m9", datetimeUTC: "2026-06-14T17:00:00Z", venueId: "hou", home: "Germany", away: "Curaçao", stage: "Group", group: "E" },
  { id: "m10", datetimeUTC: "2026-06-14T20:00:00Z", venueId: "dal", home: "Netherlands", away: "Japan", stage: "Group", group: "F" },
  { id: "m11", datetimeUTC: "2026-06-14T23:00:00Z", venueId: "phi", home: "Côte d'Ivoire", away: "Ecuador", stage: "Group", group: "E" },
  { id: "m12", datetimeUTC: "2026-06-15T02:00:00Z", venueId: "mty", home: "UEFA Playoff B", away: "Tunisia", stage: "Group", group: "F" },
  { id: "m13", datetimeUTC: "2026-06-15T16:00:00Z", venueId: "atl", home: "Spain", away: "Cabo Verde", stage: "Group", group: "H" },
  { id: "m14", datetimeUTC: "2026-06-15T19:00:00Z", venueId: "sea", home: "Belgium", away: "Egypt", stage: "Group", group: "G" },
  { id: "m15", datetimeUTC: "2026-06-15T22:00:00Z", venueId: "mia", home: "Saudi Arabia", away: "Uruguay", stage: "Group", group: "H" },
  { id: "m16", datetimeUTC: "2026-06-16T01:00:00Z", venueId: "la", home: "IR Iran", away: "New Zealand", stage: "Group", group: "G" },
  { id: "m17", datetimeUTC: "2026-06-16T19:00:00Z", venueId: "nynj", home: "France", away: "Senegal", stage: "Group", group: "I" },
  { id: "m18", datetimeUTC: "2026-06-16T22:00:00Z", venueId: "bos", home: "FIFA Playoff 2", away: "Norway", stage: "Group", group: "I" },
  { id: "m19", datetimeUTC: "2026-06-17T01:00:00Z", venueId: "kc", home: "Argentina", away: "Algeria", stage: "Group", group: "J" },
  { id: "m20", datetimeUTC: "2026-06-17T04:00:00Z", venueId: "sfb", home: "Austria", away: "Jordan", stage: "Group", group: "J" },
  { id: "m21", datetimeUTC: "2026-06-17T17:00:00Z", venueId: "hou", home: "Portugal", away: "FIFA Playoff 1", stage: "Group", group: "K" },
  { id: "m22", datetimeUTC: "2026-06-17T20:00:00Z", venueId: "dal", home: "England", away: "Croatia", stage: "Group", group: "L" },
  { id: "m23", datetimeUTC: "2026-06-17T23:00:00Z", venueId: "tor", home: "Ghana", away: "Panama", stage: "Group", group: "L" },
  { id: "m24", datetimeUTC: "2026-06-18T02:00:00Z", venueId: "mex", home: "Uzbekistan", away: "Colombia", stage: "Group", group: "K" },
  { id: "m25", datetimeUTC: "2026-06-18T16:00:00Z", venueId: "atl", home: "UEFA Playoff D", away: "South Africa", stage: "Group", group: "A" },
  { id: "m26", datetimeUTC: "2026-06-18T19:00:00Z", venueId: "la", home: "Switzerland", away: "UEFA Playoff A", stage: "Group", group: "B" },
  { id: "m27", datetimeUTC: "2026-06-18T22:00:00Z", venueId: "van", home: "Canada", away: "Qatar", stage: "Group", group: "B" },
  { id: "m28", datetimeUTC: "2026-06-19T01:00:00Z", venueId: "gdl", home: "Mexico", away: "Korea Republic", stage: "Group", group: "A" },
  { id: "m29", datetimeUTC: "2026-06-19T19:00:00Z", venueId: "sea", home: "USA", away: "Australia", stage: "Group", group: "D" },
  { id: "m30", datetimeUTC: "2026-06-19T22:00:00Z", venueId: "bos", home: "Scotland", away: "Morocco", stage: "Group", group: "C" },
  { id: "m31", datetimeUTC: "2026-06-20T01:00:00Z", venueId: "phi", home: "Brazil", away: "Haiti", stage: "Group", group: "C" },
  { id: "m32", datetimeUTC: "2026-06-20T04:00:00Z", venueId: "sfb", home: "UEFA Playoff C", away: "Paraguay", stage: "Group", group: "D" },
  { id: "m33", datetimeUTC: "2026-06-20T17:00:00Z", venueId: "hou", home: "Netherlands", away: "UEFA Playoff B", stage: "Group", group: "F" },
  { id: "m34", datetimeUTC: "2026-06-20T20:00:00Z", venueId: "tor", home: "Germany", away: "Côte d'Ivoire", stage: "Group", group: "E" },
  { id: "m35", datetimeUTC: "2026-06-21T00:00:00Z", venueId: "kc", home: "Ecuador", away: "Curaçao", stage: "Group", group: "E" },
  { id: "m36", datetimeUTC: "2026-06-21T04:00:00Z", venueId: "mty", home: "Tunisia", away: "Japan", stage: "Group", group: "F" },
  { id: "m37", datetimeUTC: "2026-06-21T16:00:00Z", venueId: "atl", home: "Spain", away: "Saudi Arabia", stage: "Group", group: "H" },
  { id: "m38", datetimeUTC: "2026-06-21T19:00:00Z", venueId: "la", home: "Belgium", away: "IR Iran", stage: "Group", group: "G" },
  { id: "m39", datetimeUTC: "2026-06-21T22:00:00Z", venueId: "mia", home: "Uruguay", away: "Cabo Verde", stage: "Group", group: "H" },
  { id: "m40", datetimeUTC: "2026-06-22T01:00:00Z", venueId: "van", home: "New Zealand", away: "Egypt", stage: "Group", group: "G" },
  { id: "m41", datetimeUTC: "2026-06-22T17:00:00Z", venueId: "dal", home: "Argentina", away: "Austria", stage: "Group", group: "J" },
  { id: "m42", datetimeUTC: "2026-06-22T21:00:00Z", venueId: "phi", home: "France", away: "FIFA Playoff 2", stage: "Group", group: "I" },
  { id: "m43", datetimeUTC: "2026-06-23T00:00:00Z", venueId: "nynj", home: "Norway", away: "Senegal", stage: "Group", group: "I" },
  { id: "m44", datetimeUTC: "2026-06-23T03:00:00Z", venueId: "sfb", home: "Jordan", away: "Algeria", stage: "Group", group: "J" },
  { id: "m45", datetimeUTC: "2026-06-23T17:00:00Z", venueId: "hou", home: "Portugal", away: "Uzbekistan", stage: "Group", group: "K" },
  { id: "m46", datetimeUTC: "2026-06-23T20:00:00Z", venueId: "bos", home: "England", away: "Ghana", stage: "Group", group: "L" },
  { id: "m47", datetimeUTC: "2026-06-23T23:00:00Z", venueId: "tor", home: "Panama", away: "Croatia", stage: "Group", group: "L" },
  { id: "m48", datetimeUTC: "2026-06-24T02:00:00Z", venueId: "gdl", home: "Colombia", away: "FIFA Playoff 1", stage: "Group", group: "K" },
  { id: "m49", datetimeUTC: "2026-06-24T19:00:00Z", venueId: "van", home: "Switzerland", away: "Canada", stage: "Group", group: "B" },
  { id: "m50", datetimeUTC: "2026-06-24T19:00:00Z", venueId: "sea", home: "UEFA Playoff A", away: "Qatar", stage: "Group", group: "B" },
  { id: "m51", datetimeUTC: "2026-06-24T22:00:00Z", venueId: "mia", home: "Scotland", away: "Brazil", stage: "Group", group: "C" },
  { id: "m52", datetimeUTC: "2026-06-24T22:00:00Z", venueId: "atl", home: "Morocco", away: "Haiti", stage: "Group", group: "C" },
  { id: "m53", datetimeUTC: "2026-06-25T01:00:00Z", venueId: "mex", home: "UEFA Playoff D", away: "Mexico", stage: "Group", group: "A" },
  { id: "m54", datetimeUTC: "2026-06-25T01:00:00Z", venueId: "mty", home: "South Africa", away: "Korea Republic", stage: "Group", group: "A" },
  { id: "m55", datetimeUTC: "2026-06-25T20:00:00Z", venueId: "phi", home: "Curaçao", away: "Côte d'Ivoire", stage: "Group", group: "E" },
  { id: "m56", datetimeUTC: "2026-06-25T20:00:00Z", venueId: "nynj", home: "Ecuador", away: "Germany", stage: "Group", group: "E" },
  { id: "m57", datetimeUTC: "2026-06-25T23:00:00Z", venueId: "dal", home: "Japan", away: "UEFA Playoff B", stage: "Group", group: "F" },
  { id: "m58", datetimeUTC: "2026-06-25T23:00:00Z", venueId: "kc", home: "Tunisia", away: "Netherlands", stage: "Group", group: "F" },
  { id: "m59", datetimeUTC: "2026-06-26T02:00:00Z", venueId: "la", home: "UEFA Playoff C", away: "USA", stage: "Group", group: "D" },
  { id: "m60", datetimeUTC: "2026-06-26T02:00:00Z", venueId: "sfb", home: "Paraguay", away: "Australia", stage: "Group", group: "D" },
  { id: "m61", datetimeUTC: "2026-06-26T19:00:00Z", venueId: "bos", home: "Norway", away: "France", stage: "Group", group: "I" },
  { id: "m62", datetimeUTC: "2026-06-26T19:00:00Z", venueId: "tor", home: "Senegal", away: "FIFA Playoff 2", stage: "Group", group: "I" },
  { id: "m63", datetimeUTC: "2026-06-27T00:00:00Z", venueId: "hou", home: "Cabo Verde", away: "Saudi Arabia", stage: "Group", group: "H" },
  { id: "m64", datetimeUTC: "2026-06-27T00:00:00Z", venueId: "gdl", home: "Uruguay", away: "Spain", stage: "Group", group: "H" },
  { id: "m65", datetimeUTC: "2026-06-27T03:00:00Z", venueId: "sea", home: "Egypt", away: "IR Iran", stage: "Group", group: "G" },
  { id: "m66", datetimeUTC: "2026-06-27T03:00:00Z", venueId: "van", home: "New Zealand", away: "Belgium", stage: "Group", group: "G" },
  { id: "m67", datetimeUTC: "2026-06-27T21:00:00Z", venueId: "nynj", home: "Panama", away: "England", stage: "Group", group: "L" },
  { id: "m68", datetimeUTC: "2026-06-27T21:00:00Z", venueId: "phi", home: "Croatia", away: "Ghana", stage: "Group", group: "L" },
  { id: "m69", datetimeUTC: "2026-06-27T23:30:00Z", venueId: "mia", home: "Colombia", away: "Portugal", stage: "Group", group: "K" },
  { id: "m70", datetimeUTC: "2026-06-27T23:30:00Z", venueId: "atl", home: "FIFA Playoff 1", away: "Uzbekistan", stage: "Group", group: "K" },
  { id: "m71", datetimeUTC: "2026-06-28T02:00:00Z", venueId: "kc", home: "Algeria", away: "Austria", stage: "Group", group: "J" },
  { id: "m72", datetimeUTC: "2026-06-28T02:00:00Z", venueId: "dal", home: "Jordan", away: "Argentina", stage: "Group", group: "J" },

  { id: "m73", datetimeUTC: "2026-06-28T19:00:00Z", venueId: "la", home: "2A", away: "2B", stage: "Round of 32", group: null },
  { id: "m74", datetimeUTC: "2026-06-29T17:00:00Z", venueId: "hou", home: "1C", away: "2F", stage: "Round of 32", group: null },
  { id: "m75", datetimeUTC: "2026-06-29T20:30:00Z", venueId: "bos", home: "1E", away: "3ABCDF", stage: "Round of 32", group: null },
  { id: "m76", datetimeUTC: "2026-06-30T01:00:00Z", venueId: "mty", home: "1F", away: "2C", stage: "Round of 32", group: null },
  { id: "m77", datetimeUTC: "2026-06-30T17:00:00Z", venueId: "dal", home: "2E", away: "2I", stage: "Round of 32", group: null },
  { id: "m78", datetimeUTC: "2026-06-30T21:00:00Z", venueId: "nynj", home: "1I", away: "3CDFGH", stage: "Round of 32", group: null },
  { id: "m79", datetimeUTC: "2026-07-01T01:00:00Z", venueId: "mex", home: "1A", away: "3CEFHI", stage: "Round of 32", group: null },
  { id: "m80", datetimeUTC: "2026-07-01T16:00:00Z", venueId: "atl", home: "1L", away: "3EHIJK", stage: "Round of 32", group: null },
  { id: "m81", datetimeUTC: "2026-07-01T20:00:00Z", venueId: "sea", home: "1G", away: "3AEHIJ", stage: "Round of 32", group: null },
  { id: "m82", datetimeUTC: "2026-07-02T00:00:00Z", venueId: "sfb", home: "1D", away: "3BEFIJ", stage: "Round of 32", group: null },
  { id: "m83", datetimeUTC: "2026-07-02T19:00:00Z", venueId: "la", home: "1H", away: "2J", stage: "Round of 32", group: null },
  { id: "m84", datetimeUTC: "2026-07-02T23:00:00Z", venueId: "tor", home: "2K", away: "2L", stage: "Round of 32", group: null },
  { id: "m85", datetimeUTC: "2026-07-03T03:00:00Z", venueId: "van", home: "1B", away: "3EFGIJ", stage: "Round of 32", group: null },
  { id: "m86", datetimeUTC: "2026-07-03T18:00:00Z", venueId: "dal", home: "2D", away: "2G", stage: "Round of 32", group: null },
  { id: "m87", datetimeUTC: "2026-07-03T22:00:00Z", venueId: "mia", home: "1J", away: "2H", stage: "Round of 32", group: null },
  { id: "m88", datetimeUTC: "2026-07-04T01:30:00Z", venueId: "kc", home: "1K", away: "3DEIJL", stage: "Round of 32", group: null },

  { id: "m89", datetimeUTC: "2026-07-04T17:00:00Z", venueId: "hou", home: "W73", away: "W75", stage: "Round of 16", group: null },
  { id: "m90", datetimeUTC: "2026-07-04T21:00:00Z", venueId: "phi", home: "W74", away: "W77", stage: "Round of 16", group: null },
  { id: "m91", datetimeUTC: "2026-07-05T20:00:00Z", venueId: "nynj", home: "W76", away: "W78", stage: "Round of 16", group: null },
  { id: "m92", datetimeUTC: "2026-07-06T00:00:00Z", venueId: "mex", home: "W79", away: "W80", stage: "Round of 16", group: null },
  { id: "m93", datetimeUTC: "2026-07-06T19:00:00Z", venueId: "dal", home: "W83", away: "W84", stage: "Round of 16", group: null },
  { id: "m94", datetimeUTC: "2026-07-07T00:00:00Z", venueId: "sea", home: "W81", away: "W82", stage: "Round of 16", group: null },
  { id: "m95", datetimeUTC: "2026-07-07T16:00:00Z", venueId: "atl", home: "W86", away: "W88", stage: "Round of 16", group: null },
  { id: "m96", datetimeUTC: "2026-07-07T20:00:00Z", venueId: "van", home: "W85", away: "W87", stage: "Round of 16", group: null },

  { id: "m97", datetimeUTC: "2026-07-09T20:00:00Z", venueId: "bos", home: "W89", away: "W90", stage: "Quarter-final", group: null },
  { id: "m98", datetimeUTC: "2026-07-10T19:00:00Z", venueId: "la", home: "W93", away: "W94", stage: "Quarter-final", group: null },
  { id: "m99", datetimeUTC: "2026-07-11T21:00:00Z", venueId: "mia", home: "W91", away: "W92", stage: "Quarter-final", group: null },
  { id: "m100", datetimeUTC: "2026-07-12T01:00:00Z", venueId: "kc", home: "W95", away: "W96", stage: "Quarter-final", group: null },

  { id: "m101", datetimeUTC: "2026-07-14T19:00:00Z", venueId: "dal", home: "W97", away: "W98", stage: "Semi-final", group: null },
  { id: "m102", datetimeUTC: "2026-07-15T19:00:00Z", venueId: "atl", home: "W99", away: "W100", stage: "Semi-final", group: null },

  { id: "m103", datetimeUTC: "2026-07-18T21:00:00Z", venueId: "mia", home: "RU101", away: "RU102", stage: "Play-off for third place", group: null },
  { id: "m104", datetimeUTC: "2026-07-19T19:00:00Z", venueId: "nynj", home: "W101", away: "W102", stage: "Final", group: null },
];

const TEAM_ALIASES = {
  "South Korea": "Korea Republic",
  "Republic of Korea": "Korea Republic",
  "Korea Rep.": "Korea Republic",
  Curacao: "Curaçao",
  "Ivory Coast": "Côte d'Ivoire",
  "Cote d'Ivoire": "Côte d'Ivoire",
  Iran: "IR Iran",
  "Cape Verde": "Cabo Verde",
  "United States": "USA",
  "United States of America": "USA",
  US: "USA",
  "U.S.": "USA",
};

const TEAM_FLAG_CODE = {
  Mexico: "MX",
  "South Africa": "ZA",
  "Korea Republic": "KR",
  Canada: "CA",
  Qatar: "QA",
  Switzerland: "CH",
  Brazil: "BR",
  Morocco: "MA",
  Haiti: "HT",
  Scotland: "GB-SCT",
  USA: "US",
  Paraguay: "PY",
  Australia: "AU",
  Germany: "DE",
  "Curaçao": "CW",
  "Côte d'Ivoire": "CI",
  Ecuador: "EC",
  Netherlands: "NL",
  Japan: "JP",
  Tunisia: "TN",
  Belgium: "BE",
  Egypt: "EG",
  "IR Iran": "IR",
  "New Zealand": "NZ",
  Spain: "ES",
  "Cabo Verde": "CV",
  Uruguay: "UY",
  "Saudi Arabia": "SA",
  France: "FR",
  Senegal: "SN",
  Norway: "NO",
  Argentina: "AR",
  Algeria: "DZ",
  Austria: "AT",
  Jordan: "JO",
  Portugal: "PT",
  Uzbekistan: "UZ",
  Colombia: "CO",
  England: "GB-ENG",
  Croatia: "HR",
  Ghana: "GH",
  Panama: "PA",
};

const GROUP_IDS = Object.keys(GROUPS);

const KO_STAGES = ["Round of 32", "Round of 16", "Quarter-final", "Semi-final", "Play-off for third place", "Final"];

const STORAGE_KEY = "wc26_sim_state_v1";

function safeJsonParse(s) {
  if (!s) return null;
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function isPlainObject(v) {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

function collapseWhitespace(s) {
  const t = String(s || "").trim();
  let out = "";
  let prevSpace = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    const isSpace = ch <= " ";
    if (isSpace) {
      if (!prevSpace) out += " ";
      prevSpace = true;
    } else {
      out += ch;
      prevSpace = false;
    }
  }
  return out;
}

function stripDiacritics(s) {
  const src = String(s || "");
  let n;
  try {
    n = src.normalize("NFKD");
  } catch {
    return src;
  }
  let out = "";
  for (let i = 0; i < n.length; i++) {
    const code = n.charCodeAt(i);
    if (code >= 0x0300 && code <= 0x036f) continue;
    out += n[i];
  }
  return out;
}

function normalizeTeamName(name) {
  if (!name) return name;
  const trimmed = collapseWhitespace(name);
  if (TEAM_ALIASES[trimmed]) return TEAM_ALIASES[trimmed];
  const deaccented = stripDiacritics(trimmed);
  if (TEAM_ALIASES[deaccented]) return TEAM_ALIASES[deaccented];
  return trimmed;
}

function isDigits(s) {
  if (!s) return false;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c < 48 || c > 57) return false;
  }
  return true;
}

function isGroupPosToken(t) {
  return t && t.length === 2 && (t[0] === "1" || t[0] === "2") && t[1] >= "A" && t[1] <= "L";
}

function isThirdToken(t) {
  if (!t || t.length < 2 || t[0] !== "3") return false;
  for (let i = 1; i < t.length; i++) {
    const c = t[i];
    if (c < "A" || c > "L") return false;
  }
  return true;
}

function isWinnerToken(t) {
  return t && t[0] === "W" && isDigits(t.slice(1));
}

function isRunnerUpToken(t) {
  return t && t.slice(0, 2) === "RU" && isDigits(t.slice(2));
}

function isPlainTeam(t) {
  return !isGroupPosToken(t) && !isThirdToken(t) && !isWinnerToken(t) && !isRunnerUpToken(t);
}

function isPlayoffLike(name) {
  return /playoff/i.test(String(name || ""));
}

function flagCodeForTeam(name) {
  const n = normalizeTeamName(name);
  if (!n) return null;
  if (!isPlainTeam(n)) return null;
  if (isPlayoffLike(n)) return "PO";
  return TEAM_FLAG_CODE[n] || null;
}

function flagUrlForCode(code, size) {
  const c = String(code || "").toLowerCase();
  if (!c || c === "po") return null;
  const s = size || "20x15";
  return `https://flagcdn.com/${s}/${c}.png`;
}

function googleMapsLinkForVenue(v, kind) {
  if (!v) return "https://www.google.com/maps";
  const base = "https://www.google.com/maps/search/?api=1&query=";
  const q = kind === "stadium" ? `${v.stadium}, ${v.city}` : v.city;
  const useCoords = Number.isFinite(v.lat) && Number.isFinite(v.lon);
  const query = useCoords && kind === "stadium" ? `${v.lat},${v.lon}` : q;
  return base + encodeURIComponent(query);
}

function parseScore(v) {
  const s = String(v ?? "").trim();
  if (s === "") return null;
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  if (n < 0) return 0;
  if (n > 99) return 99;
  return Math.trunc(n);
}

function parseIntLoose(v) {
  const s = String(v ?? "").trim();
  if (s === "") return 0;
  const n = Number(s);
  if (!Number.isFinite(n)) return 0;
  return Math.trunc(n);
}

function stableSort(arr, cmp) {
  return arr
    .map((v, i) => ({ v, i }))
    .sort((a, b) => {
      const c = Number(cmp(a.v, b.v));
      if (!Number.isFinite(c) || c === 0) return a.i - b.i;
      return c;
    })
    .map((x) => x.v);
}

function bucketAdjacent(arr, keyFn) {
  const out = [];
  let cur = [];
  let curKey = null;
  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    const k = keyFn(v);
    if (i === 0) {
      curKey = k;
      cur = [v];
      continue;
    }
    if (k === curKey) {
      cur.push(v);
    } else {
      out.push(cur);
      curKey = k;
      cur = [v];
    }
  }
  if (cur.length) out.push(cur);
  return out;
}

function computeOverallStats(team, groupMatches, results) {
  let mp = 0,
    w = 0,
    d = 0,
    l = 0,
    gf = 0,
    ga = 0;

  for (const m of groupMatches) {
    if (m.home !== team && m.away !== team) continue;
    const r = results[m.id];
    if (!r || r.home == null || r.away == null) continue;

    const isHome = m.home === team;
    const forGoals = isHome ? r.home : r.away;
    const againstGoals = isHome ? r.away : r.home;

    mp += 1;
    gf += forGoals;
    ga += againstGoals;
    if (forGoals > againstGoals) w += 1;
    else if (forGoals === againstGoals) d += 1;
    else l += 1;
  }

  const gd = gf - ga;
  const pts = w * 3 + d;
  return { mp, w, d, l, gf, ga, gd, pts };
}

function computeH2HStats(team, teamSet, groupMatches, results) {
  let mp = 0,
    w = 0,
    d = 0,
    l = 0,
    gf = 0,
    ga = 0;

  for (const m of groupMatches) {
    if (m.home !== team && m.away !== team) continue;
    const other = m.home === team ? m.away : m.home;
    if (!teamSet.has(other)) continue;

    const r = results[m.id];
    if (!r || r.home == null || r.away == null) continue;

    const isHome = m.home === team;
    const forGoals = isHome ? r.home : r.away;
    const againstGoals = isHome ? r.away : r.home;

    mp += 1;
    gf += forGoals;
    ga += againstGoals;
    if (forGoals > againstGoals) w += 1;
    else if (forGoals === againstGoals) d += 1;
    else l += 1;
  }

  const gd = gf - ga;
  const pts = w * 3 + d;
  return { mp, w, d, l, gf, ga, gd, pts };
}

function resolveTieFIFA(bucket, groupMatches, results, fairPlay, seedIndex) {
  function resolveSubset(teams) {
    const set = new Set(teams);
    const h2h = {};
    for (const t of teams) h2h[t] = computeH2HStats(t, set, groupMatches, results);

    const sorted = stableSort(teams.slice(), (a, b) => {
      if (h2h[b].pts !== h2h[a].pts) return h2h[b].pts - h2h[a].pts;
      if (h2h[b].gd !== h2h[a].gd) return h2h[b].gd - h2h[a].gd;
      if (h2h[b].gf !== h2h[a].gf) return h2h[b].gf - h2h[a].gf;
      return 0;
    });

    const buckets = bucketAdjacent(sorted, (t) => `${h2h[t].pts}|${h2h[t].gd}|${h2h[t].gf}`);

    const out = [];
    for (const sub of buckets) {
      if (sub.length === 1) {
        out.push(sub[0]);
        continue;
      }

      if (sub.length < teams.length) {
        out.push(...resolveSubset(sub));
        continue;
      }

      const finalSorted = stableSort(sub.slice(), (a, b) => {
        const fpa = fairPlay[a] ?? 0;
        const fpb = fairPlay[b] ?? 0;
        if (fpb !== fpa) return fpb - fpa;
        const sa = seedIndex[a] ?? 99999;
        const sb = seedIndex[b] ?? 99999;
        return sa - sb;
      });
      out.push(...finalSorted);
    }

    return out;
  }

  return resolveSubset(bucket);
}

function rankGroupTeams(teamList, groupMatches, results, fairPlay, seedIndex) {
  const overall = {};
  for (const t of teamList) overall[t] = computeOverallStats(t, groupMatches, results);

  const byPrimary = stableSort(teamList.slice(), (a, b) => {
    if (overall[b].pts !== overall[a].pts) return overall[b].pts - overall[a].pts;
    if (overall[b].gd !== overall[a].gd) return overall[b].gd - overall[a].gd;
    if (overall[b].gf !== overall[a].gf) return overall[b].gf - overall[a].gf;
    return 0;
  });

  const buckets = bucketAdjacent(byPrimary, (t) => `${overall[t].pts}|${overall[t].gd}|${overall[t].gf}`);

  const out = [];
  for (const bucket of buckets) {
    if (bucket.length === 1) {
      out.push(bucket[0]);
      continue;
    }
    out.push(...resolveTieFIFA(bucket, groupMatches, results, fairPlay, seedIndex));
  }

  return out;
}

function solveThirdPlaceAssignments(thirdQualGroups, r32ThirdSlots) {
  const qualSet = new Set(thirdQualGroups);
  const slots = r32ThirdSlots
    .map((s) => ({
      ...s,
      domain: Array.from(s.allowedGroups)
        .filter((g) => qualSet.has(g))
        .sort(),
    }))
    .sort((a, b) => {
      if (a.domain.length !== b.domain.length) return a.domain.length - b.domain.length;
      const ai = Number(String(a.matchId).slice(1));
      const bi = Number(String(b.matchId).slice(1));
      if (ai !== bi) return ai - bi;
      return String(a.side).localeCompare(String(b.side));
    });

  const used = new Set();
  const assignment = new Map();

  function backtrack(i) {
    if (i === slots.length) return true;
    const s = slots[i];
    const key = s.matchId + ":" + s.side;
    for (const g of s.domain) {
      if (used.has(g)) continue;
      used.add(g);
      assignment.set(key, g);
      if (backtrack(i + 1)) return true;
      assignment.delete(key);
      used.delete(g);
    }
    return false;
  }

  return backtrack(0) ? assignment : null;
}

function cx() {
  return Array.from(arguments)
    .filter(Boolean)
    .join(" ");
}

function safeTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

function formatDateTime(iso, tz) {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "TBD";
  const opts = {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: tz || "UTC",
  };
  try {
    return new Intl.DateTimeFormat(undefined, opts).format(d);
  } catch {
    return new Intl.DateTimeFormat(undefined, { ...opts, timeZone: "UTC" }).format(d);
  }
}

function formatMonthDay(iso) {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "TBD";
  try {
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: "UTC" }).format(d);
  } catch {
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", timeZone: "UTC" }).format(d);
  }
}

function matchCountLabel(n) {
  const v = Number(n) || 0;
  return v === 1 ? "1 match" : `${v} matches`;
}

function stagePillCls(stage) {
  return stage === "Group"
    ? "bg-sky-500/15 text-sky-200 border-sky-500/30"
    : stage === "Round of 32"
    ? "bg-emerald-500/15 text-emerald-200 border-emerald-500/30"
    : stage === "Round of 16"
    ? "bg-teal-500/15 text-teal-200 border-teal-500/30"
    : stage === "Quarter-final"
    ? "bg-violet-500/15 text-violet-200 border-violet-500/30"
    : stage === "Semi-final"
    ? "bg-fuchsia-500/15 text-fuchsia-200 border-fuchsia-500/30"
    : stage === "Play-off for third place"
    ? "bg-orange-500/15 text-orange-200 border-orange-500/30"
    : stage === "Final"
    ? "bg-amber-500/15 text-amber-200 border-amber-500/30"
    : "bg-zinc-500/15 text-zinc-200 border-zinc-500/30";
}

function stageAccentBarCls(stage) {
  return stage === "Group"
    ? "bg-sky-400/70"
    : stage === "Round of 32"
    ? "bg-emerald-400/70"
    : stage === "Round of 16"
    ? "bg-teal-400/70"
    : stage === "Quarter-final"
    ? "bg-violet-400/70"
    : stage === "Semi-final"
    ? "bg-fuchsia-400/70"
    : stage === "Play-off for third place"
    ? "bg-orange-400/70"
    : stage === "Final"
    ? "bg-amber-400/70"
    : "bg-zinc-400/70";
}

function stagePanelTintCls(stage) {
  return stage === "Round of 32"
    ? "bg-emerald-500/5"
    : stage === "Round of 16"
    ? "bg-teal-500/5"
    : stage === "Quarter-final"
    ? "bg-violet-500/5"
    : stage === "Semi-final"
    ? "bg-fuchsia-500/5"
    : stage === "Play-off for third place"
    ? "bg-orange-500/5"
    : stage === "Final"
    ? "bg-amber-500/5"
    : "bg-zinc-500/5";
}

function StagePill({ stage }) {
  return <span className={cx("inline-flex items-center rounded-full border px-2 py-0.5 text-xs", stagePillCls(stage))}>{stage}</span>;
}

function SlotBadge({ text }) {
  if (!text) return null;
  return <span className="ml-2 inline-flex items-center rounded-full border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[11px] font-mono text-zinc-300">{text}</span>;
}

function Flag({ team, className }) {
  const [failed, setFailed] = useState(false);
  const code = flagCodeForTeam(team);

  if (!code || failed) {
    return (
      <span className={cx("inline-flex h-3.5 w-5 items-center justify-center rounded-[3px] border border-zinc-800 bg-zinc-900 text-[10px] text-zinc-500", className)} aria-hidden="true">
        ?
      </span>
    );
  }

  if (code === "PO") {
    return (
      <span className={cx("inline-flex h-3.5 w-5 items-center justify-center rounded-[3px] border border-zinc-800 bg-zinc-900 text-[10px] text-zinc-400", className)} aria-hidden="true">
        PO
      </span>
    );
  }

  const src = flagUrlForCode(code, "20x15");
  const src2x = flagUrlForCode(code, "40x30");

  if (!src) {
    return (
      <span className={cx("inline-flex h-3.5 w-5 items-center justify-center rounded-[3px] border border-zinc-800 bg-zinc-900 text-[10px] text-zinc-500", className)} aria-hidden="true">
        ?
      </span>
    );
  }

  return (
    <img
      src={src}
      srcSet={src2x ? `${src2x} 2x` : undefined}
      width={20}
      height={15}
      loading="lazy"
      className={cx("h-3.5 w-5 rounded-[3px] border border-zinc-800 bg-zinc-900 object-cover", className)}
      alt={`${normalizeTeamName(team)} flag`}
      onError={() => setFailed(true)}
    />
  );
}

function Legend() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 shadow">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-800 p-3">
        <div className="text-sm font-semibold">Legend</div>
      </div>
      <div className="p-3 text-xs text-zinc-300">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <div>
            <div className="font-mono text-zinc-200">1A</div>
            <div className="text-zinc-400">Winner of Group A</div>
          </div>
          <div>
            <div className="font-mono text-zinc-200">2B</div>
            <div className="text-zinc-400">Runner-up of Group B</div>
          </div>
          <div>
            <div className="font-mono text-zinc-200">3ABCDF</div>
            <div className="text-zinc-400">A qualifying 3rd-place team from one of those groups (assigned by mapping)</div>
          </div>
          <div>
            <div className="font-mono text-zinc-200">W73</div>
            <div className="text-zinc-400">Winner of Match 73</div>
          </div>
          <div>
            <div className="font-mono text-zinc-200">RU101</div>
            <div className="text-zinc-400">Loser of Match 101 (used for the third-place play-off)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function extractOfficialThirdTableFromHtml(html) {
  if (typeof window === "undefined") return null;
  const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
  const tables = Array.from(doc.querySelectorAll("table.wikitable"));
  const table = tables.find((t) => String(t.textContent || "").includes("1A") && String(t.textContent || "").includes("3"));
  if (!table) return null;

  const rows = Array.from(table.querySelectorAll("tbody tr"));
  const mapping = {};

  for (const tr of rows) {
    const raw = Array.from(tr.querySelectorAll("th,td"))
      .map((n) => collapseWhitespace(n.textContent))
      .filter(Boolean)
      .join(" ");

    const tokens = raw
      .split(" ")
      .map((t) => t.trim())
      .filter(Boolean);

    const groups = tokens.filter((t) => /^[A-L]$/.test(t)).slice(0, 8);
    const thirds = tokens.filter((t) => /^3[A-L]$/.test(t)).slice(0, 8);

    if (groups.length !== 8 || thirds.length !== 8) continue;

    const key = groups.join("");
    mapping[key] = {
      A: thirds[0][1],
      B: thirds[1][1],
      D: thirds[2][1],
      E: thirds[3][1],
      G: thirds[4][1],
      I: thirds[5][1],
      K: thirds[6][1],
      L: thirds[7][1],
    };
  }

  return Object.keys(mapping).length ? mapping : null;
}

function StatsRail({ stats }) {
  const items = [
    { key: "ko", Icon: Medal, value: String(stats.koMatches), label: "Knockout matches" },
    { key: "venues", Icon: Landmark, value: String(stats.venuesCount), label: "Venues" },
    { key: "teams", Icon: Users, value: String(stats.teamsCount), label: "Teams" },
    { key: "matches", Icon: Trophy, value: String(stats.matchesCount), label: "Matches" },
    { key: "groups", Icon: Sparkles, value: String(stats.groupsCount), label: "Groups" },
    { key: "dates", Icon: Calendar, value: stats.dates, label: "Tournament dates" },
  ];

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/55 shadow backdrop-blur">
      <div className="grid grid-cols-2 divide-y divide-zinc-800 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0 lg:divide-x">
        {items.map(({ key, Icon, value, label }) => (
          <div key={key} className="group flex items-center gap-3 p-3 transition-colors hover:bg-zinc-950/25">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/40 transition-transform group-hover:-translate-y-0.5">
              <Icon className="h-4 w-4 text-zinc-300" />
            </div>
            <div className="min-w-0">
              <div className={cx("font-semibold tracking-tight text-zinc-100", key === "dates" ? "text-sm" : "text-lg")}>{value}</div>
              <div className="text-[11px] text-zinc-500">{label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Podium({ champion, runnerUp, third }) {
  const rows = [
    { key: "c", Icon: Trophy, label: "Champion", team: champion, iconCls: "text-amber-200" },
    { key: "r", Icon: Medal, label: "Runner-up", team: runnerUp, iconCls: "text-zinc-200" },
    { key: "t", Icon: Medal, label: "3rd", team: third, iconCls: "text-orange-200" },
  ];

  return (
    <div className="space-y-1.5 text-sm">
      {rows.map(({ key, Icon, label, team, iconCls }) => (
        <div key={key} className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-zinc-400">
            <Icon className={cx("h-4 w-4", iconCls)} />
            <span>{label}</span>
          </div>
          <div className="inline-flex min-w-0 items-center gap-2">
            {team ? <Flag team={team} className="opacity-90" /> : null}
            <div className="min-w-0 truncate font-semibold text-zinc-100">{team || "TBD"}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function runSelfTests() {
  const assert = (cond, msg) => {
    console.assert(cond, msg);
  };

  assert(normalizeTeamName("South Korea") === "Korea Republic", "alias: South Korea → Korea Republic");
  assert(normalizeTeamName("Curacao") === "Curaçao", "alias: Curacao → Curaçao");
  assert(isGroupPosToken("1A") === true, "token: 1A is group position");
  assert(isGroupPosToken("3A") === false, "token: 3A is not group position");
  assert(isThirdToken("3ABCDF") === true, "token: 3ABCDF is third token");
  assert(isThirdToken("3A1") === false, "token: 3A1 invalid");

  const demoSlots = [
    { matchId: "m75", side: "away", token: "3ABCDF", allowedGroups: new Set(["A", "B", "C"]) },
    { matchId: "m78", side: "away", token: "3CDFGH", allowedGroups: new Set(["C", "D"]) },
  ];
  const demo = solveThirdPlaceAssignments(["A", "C", "D"], demoSlots);
  assert(demo instanceof Map || demo === null, "third-place assignment returns Map|null");
  if (demo) {
    const a = demo.get("m75:away");
    const b = demo.get("m78:away");
    assert(["A", "C"].includes(a), "assignment respects allowed groups");
    assert(["C", "D"].includes(b), "assignment respects allowed groups");
    assert(a !== b, "assignment uses unique groups");
  }
}

export default function WorldCup26Preview() {
  const venuesById = useMemo(() => Object.fromEntries(VENUES.map((v) => [v.id, v])), []);

  const [clientTz, setClientTz] = useState("UTC");
  useEffect(() => {
    setClientTz(safeTimeZone());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const isDev = typeof process !== "undefined" && process?.env?.NODE_ENV !== "production";
      if (isDev) runSelfTests();
    } catch {
      void 0;
    }
  }, []);

  const seedIndex = useMemo(() => {
    const idx = {};
    for (const g of GROUP_IDS) {
      GROUPS[g].forEach((t, i) => {
        idx[normalizeTeamName(t)] = g.charCodeAt(0) * 10 + i;
      });
    }
    return idx;
  }, []);

  const normGroups = useMemo(() => {
    const out = {};
    for (const g of GROUP_IDS) out[g] = GROUPS[g].map(normalizeTeamName);
    return out;
  }, []);

  const normMatches = useMemo(() => {
    return MATCHES.map((m) => {
      const home = isPlainTeam(m.home) ? normalizeTeamName(m.home) : m.home;
      const away = isPlainTeam(m.away) ? normalizeTeamName(m.away) : m.away;
      return { ...m, home, away };
    });
  }, []);

  const matchById = useMemo(() => Object.fromEntries(normMatches.map((m) => [m.id, m])), [normMatches]);

  const [tab, setTab] = useState("home");
  const [timeMode, setTimeMode] = useState("AUTO");

  const [results, setResults] = useState({});
  const [fairPlay, setFairPlay] = useState({});

  const [stageFilter, setStageFilter] = useState("ALL");
  const [query, setQuery] = useState("");

  const [officialThirdTable, setOfficialThirdTable] = useState(null);
  const officialFetchOnce = useRef(false);
  const saveTimer = useRef(null);

  const [previewMode, setPreviewMode] = useState("all");
  const [previewGroup, setPreviewGroup] = useState("A");
  const [lastRandomizeLabel, setLastRandomizeLabel] = useState("");

  const [venuesExpanded, setVenuesExpanded] = useState(false);
  const [nowTs, setNowTs] = useState(() => Date.now());

  useEffect(() => {
    if (typeof window === "undefined") return;
    const st = safeJsonParse(localStorage.getItem(STORAGE_KEY));
    if (!st) return;

    if (typeof st.tab === "string") setTab(st.tab);
    if (st.timeMode === "AUTO" || st.timeMode === "VENUE") setTimeMode(st.timeMode);
    if (isPlainObject(st.results)) setResults(st.results);
    if (isPlainObject(st.fairPlay)) setFairPlay(st.fairPlay);
    if (typeof st.stageFilter === "string") setStageFilter(st.stageFilter);
    if (typeof st.query === "string") setQuery(st.query);
    if (typeof st.venuesExpanded === "boolean") setVenuesExpanded(st.venuesExpanded);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        const payload = { tab, timeMode, results, fairPlay, stageFilter, query, venuesExpanded };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch {
        void 0;
      }
    }, 250);

    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [tab, timeMode, results, fairPlay, stageFilter, query, venuesExpanded]);

  useEffect(() => {
    const every = tab === "home" ? 1000 : 15000;
    const id = setInterval(() => setNowTs(Date.now()), every);
    return () => clearInterval(id);
  }, [tab]);

  useEffect(() => {
    if (officialThirdTable) return;
    if (officialFetchOnce.current) return;
    officialFetchOnce.current = true;

    const k = "wc26_official_third_table_v1";
    try {
      const cached = localStorage.getItem(k);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === "object") {
          setOfficialThirdTable(parsed);
          return;
        }
      }
    } catch {
      void 0;
    }

    fetch("https://en.wikipedia.org/w/api.php?action=parse&page=Template:2026_FIFA_World_Cup_third-place_table&prop=text&format=json&formatversion=2&origin=*")
      .then((r) => r.json())
      .then((j) => {
        const html = j?.parse?.text;
        const tbl = extractOfficialThirdTableFromHtml(html);
        if (!tbl) return;
        setOfficialThirdTable(tbl);
        try {
          localStorage.setItem(k, JSON.stringify(tbl));
        } catch {
          void 0;
        }
      })
      .catch(() => void 0);
  }, [officialThirdTable]);

  const setMatchField = useCallback((matchId, field, value) => {
    const n = parseScore(value);
    setResults((prev) => {
      const cur = prev[matchId] || { home: null, away: null, adv: null };
      const nextEntry = { ...cur, [field]: n };
      if (nextEntry.home == null || nextEntry.away == null) nextEntry.adv = null;
      else if (nextEntry.home !== nextEntry.away) nextEntry.adv = null;
      return { ...prev, [matchId]: nextEntry };
    });
  }, []);

  const setAdv = useCallback((matchId, adv) => {
    setResults((prev) => {
      const cur = prev[matchId] || { home: null, away: null, adv: null };
      return { ...prev, [matchId]: { ...cur, adv } };
    });
  }, []);

  const resetAll = useCallback(() => {
    setResults({});
    setFairPlay({});
    setLastRandomizeLabel("");
    setPreviewMode("all");
    setPreviewGroup("A");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      void 0;
    }
  }, []);

  const setFairPlayForTeam = useCallback((team, value) => {
    const t = normalizeTeamName(team);
    const v = parseIntLoose(value);
    setFairPlay((prev) => ({ ...prev, [t]: v }));
  }, []);

  const groupMatchesByGroup = useMemo(() => {
    const out = {};
    for (const g of GROUP_IDS) out[g] = [];
    for (const m of normMatches) if (m.stage === "Group" && m.group && out[m.group]) out[m.group].push(m);
    for (const g of GROUP_IDS) out[g].sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
    return out;
  }, [normMatches]);

  const standingsByGroup = useMemo(() => {
    const out = {};
    for (const g of GROUP_IDS) {
      const teams = normGroups[g];
      const ranked = rankGroupTeams(teams, groupMatchesByGroup[g] || [], results, fairPlay, seedIndex);
      out[g] = ranked.map((t) => ({ team: t, fairPlay: fairPlay[t] ?? 0, ...computeOverallStats(t, groupMatchesByGroup[g] || [], results) }));
    }
    return out;
  }, [normGroups, groupMatchesByGroup, results, fairPlay, seedIndex]);

  const thirdRanking = useMemo(() => {
    const rows = GROUP_IDS.map((g) => {
      const third = standingsByGroup[g]?.[2]?.team;
      const stats = third ? computeOverallStats(third, groupMatchesByGroup[g] || [], results) : { mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
      return { group: g, team: third || "3" + g, fairPlay: fairPlay[third] ?? 0, ...stats, seed: seedIndex[third] ?? 99999 };
    });

    return stableSort(rows, (a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.gd !== a.gd) return b.gd - a.gd;
      if (b.gf !== a.gf) return b.gf - a.gf;
      if (b.fairPlay !== a.fairPlay) return b.fairPlay - a.fairPlay;
      return a.seed - b.seed;
    });
  }, [standingsByGroup, groupMatchesByGroup, results, fairPlay, seedIndex]);

  const bestThird8 = useMemo(() => thirdRanking.slice(0, 8), [thirdRanking]);
  const bestThirdGroups = useMemo(() => bestThird8.map((r) => r.group).sort(), [bestThird8]);

  const r32ThirdSlots = useMemo(() => {
    const r32 = normMatches.filter((m) => m.stage === "Round of 32");
    const slots = [];
    for (const m of r32) {
      for (const side of ["home", "away"]) {
        const tok = m[side];
        if (isThirdToken(tok)) {
          const letters = tok.slice(1).split("");
          slots.push({ matchId: m.id, side, token: tok, allowedGroups: new Set(letters) });
        }
      }
    }
    return slots;
  }, [normMatches]);

  const thirdAssignment = useMemo(() => {
    const key = bestThirdGroups.join("");

    function officialAssignment() {
      if (!officialThirdTable) return null;
      const row = officialThirdTable[key];
      if (!row) return null;

      const assign = new Map();

      for (const s of r32ThirdSlots) {
        const m = matchById[s.matchId];
        if (!m) return null;
        const otherSide = s.side === "home" ? "away" : "home";
        const otherTok = m[otherSide];
        if (!isGroupPosToken(otherTok) || otherTok[0] !== "1") return null;
        const winnerGroup = otherTok[1];
        const g = row[winnerGroup];
        if (!g) return null;
        const slotKey = s.matchId + ":" + s.side;
        assign.set(slotKey, g);
      }

      const used = new Set(Array.from(assign.values()));
      if (used.size !== 8) return null;

      return assign;
    }

    const o = officialAssignment();
    if (o) return o;
    return solveThirdPlaceAssignments(bestThirdGroups, r32ThirdSlots);
  }, [bestThirdGroups, r32ThirdSlots, matchById, officialThirdTable]);

  const resolver = useMemo(() => {
    const cache = new Map();

    function resolveTeamToken(match, side, stack) {
      const token = match[side];

      if (isGroupPosToken(token)) {
        const place = token[0];
        const g = token[1];
        const row = standingsByGroup[g];
        if (!row) return token;
        return place === "1" ? row[0]?.team || token : row[1]?.team || token;
      }

      if (isThirdToken(token)) {
        const key = match.id + ":" + side;
        const g = thirdAssignment?.get(key);
        if (!g) return token;
        return standingsByGroup[g]?.[2]?.team || "3" + g;
      }

      if (isWinnerToken(token)) {
        const n = Number(token.slice(1));
        return winnerOf("m" + n, stack) || token;
      }

      if (isRunnerUpToken(token)) {
        const n = Number(token.slice(2));
        return loserOf("m" + n, stack) || token;
      }

      return token;
    }

    function winnerOf(matchId, stack) {
      const ck = "W:" + matchId;
      if (cache.has(ck)) return cache.get(ck);
      if (stack.has(ck)) return null;
      stack.add(ck);

      const m = matchById[matchId];
      if (!m) {
        stack.delete(ck);
        return null;
      }

      const h = resolveTeamToken(m, "home", stack);
      const a = resolveTeamToken(m, "away", stack);
      const r = results[matchId];

      let out = null;
      if (r && r.home != null && r.away != null) {
        if (r.home > r.away) out = h;
        else if (r.away > r.home) out = a;
        else if (r.adv === "home") out = h;
        else if (r.adv === "away") out = a;
      }

      cache.set(ck, out);
      stack.delete(ck);
      return out;
    }

    function loserOf(matchId, stack) {
      const ck = "RU:" + matchId;
      if (cache.has(ck)) return cache.get(ck);
      if (stack.has(ck)) return null;
      stack.add(ck);

      const m = matchById[matchId];
      if (!m) {
        stack.delete(ck);
        return null;
      }

      const h = resolveTeamToken(m, "home", stack);
      const a = resolveTeamToken(m, "away", stack);
      const r = results[matchId];

      let out = null;
      if (r && r.home != null && r.away != null) {
        if (r.home > r.away) out = a;
        else if (r.away > r.home) out = h;
        else if (r.adv === "home") out = a;
        else if (r.adv === "away") out = h;
      }

      cache.set(ck, out);
      stack.delete(ck);
      return out;
    }

    return {
      resolveTeam: (match, side) => resolveTeamToken(match, side, new Set()),
      winnerOf: (matchId) => winnerOf(matchId, new Set()),
      loserOf: (matchId) => loserOf(matchId, new Set()),
    };
  }, [matchById, results, standingsByGroup, thirdAssignment]);

  const stages = useMemo(() => ["ALL", ...Array.from(new Set(normMatches.map((m) => m.stage)))], [normMatches]);

  const filteredSchedule = useMemo(() => {
    const q = query.trim().toLowerCase();
    return normMatches.filter((m) => {
      if (stageFilter !== "ALL" && m.stage !== stageFilter) return false;
      if (!q) return true;
      const v = venuesById[m.venueId];
      const h = resolver.resolveTeam(m, "home");
      const a = resolver.resolveTeam(m, "away");
      const hay = [m.id, m.stage, m.group || "", h, a, v?.city || "", v?.stadium || ""].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }, [normMatches, stageFilter, query, venuesById, resolver]);

  const scheduleSections = useMemo(() => {
    const byGroup = {};
    const byStage = {};

    for (const m of filteredSchedule) {
      if (m.stage === "Group") {
        const g = m.group || "?";
        if (!byGroup[g]) byGroup[g] = [];
        byGroup[g].push(m);
      } else {
        const s = m.stage || "Other";
        if (!byStage[s]) byStage[s] = [];
        byStage[s].push(m);
      }
    }

    const sections = [];
    const wantGroups = stageFilter === "ALL" || stageFilter === "Group";

    if (wantGroups) {
      for (const g of GROUP_IDS) {
        const ms = (byGroup[g] || []).slice().sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
        if (ms.length) sections.push({ key: `group-${g}`, title: `Group ${g}`, matches: ms });
      }

      const extra = Object.keys(byGroup)
        .filter((g) => !GROUP_IDS.includes(g))
        .sort();
      for (const g of extra) {
        const ms = byGroup[g].slice().sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
        if (ms.length) sections.push({ key: `group-${g}`, title: `Group ${g}`, matches: ms });
      }
    }

    const extras = Object.keys(byStage)
      .filter((s) => !KO_STAGES.includes(s))
      .sort();

    for (const s of KO_STAGES.concat(extras)) {
      const ms = (byStage[s] || []).slice().sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
      if (ms.length) sections.push({ key: `stage-${s}`, title: s, matches: ms });
    }

    return sections;
  }, [filteredSchedule, stageFilter]);

  const bracketByStage = useMemo(() => {
    const out = {};
    for (const s of KO_STAGES) out[s] = [];
    for (const m of normMatches) if (out[m.stage]) out[m.stage].push(m);
    for (const s of KO_STAGES) out[s].sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
    return out;
  }, [normMatches]);

  const champion = useMemo(() => resolver.winnerOf("m104") || null, [resolver]);
  const runnerUp = useMemo(() => resolver.loserOf("m104") || null, [resolver]);
  const thirdPlaceWinner = useMemo(() => resolver.winnerOf("m103") || null, [resolver]);

  function MatchCard({ m, compact }) {
    const v = venuesById[m.venueId];
    const r = results[m.id] || { home: null, away: null, adv: null };

    const resolvedHome = resolver.resolveTeam(m, "home");
    const resolvedAway = resolver.resolveTeam(m, "away");

    const rawHome = m.home;
    const rawAway = m.away;

    const showHomeSlot = !isPlainTeam(rawHome);
    const showAwaySlot = !isPlainTeam(rawAway);

    const isKO = m.stage !== "Group";
    const tieNeedsPick = isKO && r.home != null && r.away != null && r.home === r.away;

    const tz = timeMode === "VENUE" ? v?.tz || "UTC" : clientTz || "UTC";
    const timeText = formatDateTime(m.datetimeUTC, tz);

    const stadiumHref = googleMapsLinkForVenue(v, "stadium");
    const cityHref = googleMapsLinkForVenue(v, "city");

    return (
      <div className={cx("relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-950/55", compact ? "" : "")}>
        <div className={cx("absolute inset-x-0 top-0 h-[2px]", stageAccentBarCls(m.stage))} />

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <div className="text-xs font-semibold tracking-wide text-zinc-200">{m.id.toUpperCase()}</div>
              <StagePill stage={m.stage} />
              {m.group ? <span className="text-xs text-zinc-400">Group {m.group}</span> : null}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
              <div className="inline-flex items-center gap-1">
                <Calendar className="h-4 w-4 text-zinc-500" />
                <span>{timeText}</span>
              </div>
              <a href={stadiumHref} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-zinc-200" title="Open in Google Maps">
                <Landmark className="h-4 w-4 text-zinc-500" />
                <span className="truncate">{v?.fifaName || v?.stadium || "TBD"}</span>
              </a>
              <a href={cityHref} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-zinc-200" title="Open in Google Maps">
                <MapPin className="h-4 w-4 text-zinc-500" />
                <span className="truncate">{v?.city || "TBD"}</span>
              </a>
            </div>
          </div>
        </div>

        {m.stage === "Round of 32" && (showHomeSlot || showAwaySlot) ? (
          <div className="mt-2 text-xs text-zinc-500">
            Slots:&nbsp;<span className="font-mono text-zinc-300">{rawHome}</span>
            <span className="mx-1 text-zinc-600">vs</span>
            <span className="font-mono text-zinc-300">{rawAway}</span>
          </div>
        ) : null}

        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)_auto] items-center gap-2">
          <div className="flex items-center justify-center">
            <Flag team={resolvedHome} />
          </div>

          <div className="min-w-0 text-sm whitespace-normal break-words leading-snug">
            {resolvedHome}
            {showHomeSlot ? <SlotBadge text={rawHome} /> : null}
          </div>

          <input
            inputMode="numeric"
            pattern="[0-9]*"
            className={cx(
              "rounded-lg bg-zinc-900 px-2 py-1 text-center text-sm text-zinc-100 outline-none ring-1 ring-zinc-800 transition-colors focus:ring-zinc-600",
              compact ? "w-12" : "w-14"
            )}
            value={r.home ?? ""}
            onChange={(e) => setMatchField(m.id, "home", e.target.value)}
            placeholder="-"
            aria-label={`${resolvedHome} goals`}
          />
          <div className="text-center text-sm text-zinc-500">–</div>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            className={cx(
              "rounded-lg bg-zinc-900 px-2 py-1 text-center text-sm text-zinc-100 outline-none ring-1 ring-zinc-800 transition-colors focus:ring-zinc-600",
              compact ? "w-12" : "w-14"
            )}
            value={r.away ?? ""}
            onChange={(e) => setMatchField(m.id, "away", e.target.value)}
            placeholder="-"
            aria-label={`${resolvedAway} goals`}
          />

          <div className="min-w-0 text-right text-sm whitespace-normal break-words leading-snug">
            {resolvedAway}
            {showAwaySlot ? <SlotBadge text={rawAway} /> : null}
          </div>

          <div className="flex items-center justify-center">
            <Flag team={resolvedAway} />
          </div>
        </div>

        {tieNeedsPick ? (
          <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-zinc-900/60 p-2">
            <div className="text-xs text-zinc-400">Tie — pick winner (ET/pens)</div>
            <div className="flex gap-2">
              <button
                className={cx("rounded-xl px-2 py-1 text-xs transition-colors", r.adv === "home" ? "bg-zinc-100 text-zinc-950" : "bg-zinc-800 hover:bg-zinc-700")}
                onClick={() => setAdv(m.id, "home")}
              >
                {resolvedHome}
              </button>
              <button
                className={cx("rounded-xl px-2 py-1 text-xs transition-colors", r.adv === "away" ? "bg-zinc-100 text-zinc-950" : "bg-zinc-800 hover:bg-zinc-700")}
                onClick={() => setAdv(m.id, "away")}
              >
                {resolvedAway}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  function GroupMatchRow({ m }) {
    const r = results[m.id] || { home: null, away: null, adv: null };
    return (
      <div className="relative overflow-hidden flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-950/40 p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-950/55">
        <div className={cx("absolute inset-x-0 top-0 h-[2px]", stageAccentBarCls("Group"))} />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-xs font-semibold tracking-wide text-zinc-200">{m.id.toUpperCase()}</span>
            <span className="text-xs text-zinc-500">Group {m.group}</span>
          </div>
        </div>

        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)_auto] items-center gap-2">
          <div className="flex items-center justify-center">
            <Flag team={m.home} />
          </div>
          <div className="min-w-0 break-words text-sm leading-snug">{m.home}</div>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            className="w-12 rounded-lg bg-zinc-900 px-2 py-1 text-center text-sm text-zinc-100 outline-none ring-1 ring-zinc-800 transition-colors focus:ring-zinc-600"
            value={r.home ?? ""}
            onChange={(e) => setMatchField(m.id, "home", e.target.value)}
            placeholder="-"
            aria-label={`${m.home} goals`}
          />
          <div className="text-center text-sm text-zinc-500">–</div>
          <input
            inputMode="numeric"
            pattern="[0-9]*"
            className="w-12 rounded-lg bg-zinc-900 px-2 py-1 text-center text-sm text-zinc-100 outline-none ring-1 ring-zinc-800 transition-colors focus:ring-zinc-600"
            value={r.away ?? ""}
            onChange={(e) => setMatchField(m.id, "away", e.target.value)}
            placeholder="-"
            aria-label={`${m.away} goals`}
          />
          <div className="min-w-0 break-words text-right text-sm leading-snug">{m.away}</div>
          <div className="flex items-center justify-center">
            <Flag team={m.away} />
          </div>
        </div>
      </div>
    );
  }

  const randomizeGroup = useCallback(
    (g) => {
      const ms = groupMatchesByGroup[g] || [];
      const rndFP = () => -Math.floor(Math.random() * 11);

      setResults((prev) => {
        const next = { ...prev };
        for (const m of normMatches) if (m.stage !== "Group") delete next[m.id];
        for (const m of ms) next[m.id] = { home: Math.floor(Math.random() * 5), away: Math.floor(Math.random() * 5), adv: null };
        return next;
      });

      setFairPlay((prev) => {
        const next = { ...prev };
        for (const t of normGroups[g] || []) next[t] = rndFP();
        return next;
      });

      setPreviewMode("group");
      setPreviewGroup(g);
      setLastRandomizeLabel(`Randomized Group ${g} (knockout cleared)`);
    },
    [groupMatchesByGroup, normMatches, normGroups]
  );

  const randomizeAllGroups = useCallback(() => {
    const rndFP = () => -Math.floor(Math.random() * 11);

    setResults((prev) => {
      const next = { ...prev };
      for (const m of normMatches) if (m.stage !== "Group") delete next[m.id];
      for (const g of GROUP_IDS) {
        const ms = groupMatchesByGroup[g] || [];
        for (const m of ms) next[m.id] = { home: Math.floor(Math.random() * 5), away: Math.floor(Math.random() * 5), adv: null };
      }
      return next;
    });

    setFairPlay(() => {
      const next = {};
      for (const g of GROUP_IDS) for (const t of normGroups[g] || []) next[t] = rndFP();
      return next;
    });

    setPreviewMode("all");
    setLastRandomizeLabel("Randomized all group matches (knockout cleared)");
  }, [groupMatchesByGroup, normMatches, normGroups]);

  const randomizeTournament = useCallback(() => {
    function rndGoals() {
      return Math.floor(Math.random() * 5);
    }

    const rndFP = () => -Math.floor(Math.random() * 11);
    const fairPlayLocal = {};
    for (const g of GROUP_IDS) for (const t of normGroups[g] || []) fairPlayLocal[t] = rndFP();

    function computeStandingsLocal(nextResults) {
      const out = {};
      for (const g of GROUP_IDS) {
        const teams = normGroups[g];
        const ranked = rankGroupTeams(teams, groupMatchesByGroup[g] || [], nextResults, fairPlayLocal, seedIndex);
        out[g] = ranked.map((t) => ({ team: t, fairPlay: fairPlayLocal[t] ?? 0, ...computeOverallStats(t, groupMatchesByGroup[g] || [], nextResults) }));
      }
      return out;
    }

    function computeThirdRankingLocal(standingsLocal, nextResults) {
      const rows = GROUP_IDS.map((g) => {
        const third = standingsLocal[g]?.[2]?.team;
        const stats = third ? computeOverallStats(third, groupMatchesByGroup[g] || [], nextResults) : { mp: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
        return { group: g, team: third || "3" + g, fairPlay: fairPlayLocal[third] ?? 0, ...stats, seed: seedIndex[third] ?? 99999 };
      });

      return stableSort(rows, (a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts;
        if (b.gd !== a.gd) return b.gd - a.gd;
        if (b.gf !== a.gf) return b.gf - a.gf;
        if (b.fairPlay !== a.fairPlay) return b.fairPlay - a.fairPlay;
        return a.seed - b.seed;
      });
    }

    function computeThirdAssignmentLocal(bestGroups) {
      const key = bestGroups.join("");

      function officialAssignmentLocal() {
        if (!officialThirdTable) return null;
        const row = officialThirdTable[key];
        if (!row) return null;

        const assign = new Map();
        for (const s of r32ThirdSlots) {
          const m = matchById[s.matchId];
          if (!m) return null;
          const otherSide = s.side === "home" ? "away" : "home";
          const otherTok = m[otherSide];
          if (!isGroupPosToken(otherTok) || otherTok[0] !== "1") return null;
          const winnerGroup = otherTok[1];
          const g = row[winnerGroup];
          if (!g) return null;
          const slotKey = s.matchId + ":" + s.side;
          assign.set(slotKey, g);
        }

        const used = new Set(Array.from(assign.values()));
        if (used.size !== 8) return null;
        return assign;
      }

      const o = officialAssignmentLocal();
      if (o) return o;
      return solveThirdPlaceAssignments(bestGroups, r32ThirdSlots);
    }

    function winnerOfLocal(matchId, nextResults, standingsLocal, thirdAssign, stack) {
      const key = "W:" + matchId;
      if (stack.has(key)) return null;
      stack.add(key);
      const m = matchById[matchId];
      if (!m) {
        stack.delete(key);
        return null;
      }
      const h = resolveTokenLocal(m, "home", nextResults, standingsLocal, thirdAssign, stack);
      const a = resolveTokenLocal(m, "away", nextResults, standingsLocal, thirdAssign, stack);
      const r = nextResults[matchId];
      let out = null;
      if (r && r.home != null && r.away != null) {
        if (r.home > r.away) out = h;
        else if (r.away > r.home) out = a;
        else if (r.adv === "home") out = h;
        else if (r.adv === "away") out = a;
      }
      stack.delete(key);
      return out;
    }

    function loserOfLocal(matchId, nextResults, standingsLocal, thirdAssign, stack) {
      const key = "RU:" + matchId;
      if (stack.has(key)) return null;
      stack.add(key);
      const m = matchById[matchId];
      if (!m) {
        stack.delete(key);
        return null;
      }
      const h = resolveTokenLocal(m, "home", nextResults, standingsLocal, thirdAssign, stack);
      const a = resolveTokenLocal(m, "away", nextResults, standingsLocal, thirdAssign, stack);
      const r = nextResults[matchId];
      let out = null;
      if (r && r.home != null && r.away != null) {
        if (r.home > r.away) out = a;
        else if (r.away > r.home) out = h;
        else if (r.adv === "home") out = a;
        else if (r.adv === "away") out = h;
      }
      stack.delete(key);
      return out;
    }

    function resolveTokenLocal(match, side, nextResults, standingsLocal, thirdAssign, stack) {
      const token = match[side];

      if (isGroupPosToken(token)) {
        const place = token[0];
        const g = token[1];
        const row = standingsLocal[g];
        if (!row) return token;
        return place === "1" ? row[0]?.team || token : row[1]?.team || token;
      }

      if (isThirdToken(token)) {
        const key = match.id + ":" + side;
        const g = thirdAssign?.get(key);
        if (!g) return token;
        return standingsLocal[g]?.[2]?.team || "3" + g;
      }

      if (isWinnerToken(token)) {
        const n = Number(token.slice(1));
        return winnerOfLocal("m" + n, nextResults, standingsLocal, thirdAssign, stack) || token;
      }

      if (isRunnerUpToken(token)) {
        const n = Number(token.slice(2));
        return loserOfLocal("m" + n, nextResults, standingsLocal, thirdAssign, stack) || token;
      }

      return token;
    }

    const next = {};

    for (const g of GROUP_IDS) {
      const ms = groupMatchesByGroup[g] || [];
      for (const m of ms) next[m.id] = { home: rndGoals(), away: rndGoals(), adv: null };
    }

    const standingsLocal = computeStandingsLocal(next);
    const thirdLocal = computeThirdRankingLocal(standingsLocal, next);
    const bestGroups = thirdLocal
      .slice(0, 8)
      .map((r) => r.group)
      .sort();

    const thirdAssign = computeThirdAssignmentLocal(bestGroups);

    const koMatches = normMatches
      .filter((m) => m.stage !== "Group")
      .slice()
      .sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));

    for (const m of koMatches) {
      const r = { home: rndGoals(), away: rndGoals(), adv: null };
      if (r.home === r.away) r.adv = Math.random() < 0.5 ? "home" : "away";
      next[m.id] = r;
      resolveTokenLocal(m, "home", next, standingsLocal, thirdAssign, new Set());
      resolveTokenLocal(m, "away", next, standingsLocal, thirdAssign, new Set());
    }

    setResults(next);
    setFairPlay(fairPlayLocal);
    setPreviewMode("all");
    setLastRandomizeLabel("Randomized entire tournament (group + knockout)");
  }, [groupMatchesByGroup, normMatches, normGroups, seedIndex, r32ThirdSlots, matchById, officialThirdTable]);

  const previewGroupMatches = useMemo(() => groupMatchesByGroup[previewGroup] || [], [groupMatchesByGroup, previewGroup]);
  const allGroupMatches = useMemo(() => GROUP_IDS.map((g) => ({ group: g, matches: groupMatchesByGroup[g] || [] })), [groupMatchesByGroup]);

  const matchesByTime = useMemo(() => {
    const arr = normMatches.slice();
    arr.sort((a, b) => new Date(a.datetimeUTC).getTime() - new Date(b.datetimeUTC).getTime());
    return arr;
  }, [normMatches]);

  const openingMatch = matchesByTime[0] || null;
  const finalMatch = matchesByTime[matchesByTime.length - 1] || null;

  const countdown = useMemo(() => {
    if (!openingMatch) return null;
    const t = new Date(openingMatch.datetimeUTC).getTime();
    if (!Number.isFinite(t)) return null;
    const diffSec = Math.max(0, Math.floor((t - nowTs) / 1000));
    const days = Math.floor(diffSec / 86400);
    const hours = Math.floor((diffSec % 86400) / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    return { days, hours, mins, secs };
  }, [openingMatch, nowTs]);

  const nextUpMatches = useMemo(() => {
    const now = nowTs;
    const upcoming = matchesByTime.filter((m) => new Date(m.datetimeUTC).getTime() >= now);
    const src = upcoming.length ? upcoming : matchesByTime;
    return src.slice(0, 6);
  }, [matchesByTime, nowTs]);

  const progress = useMemo(() => {
    let totalScored = 0;
    let groupTotal = 0;
    let groupScored = 0;

    for (const m of normMatches) {
      const r = results[m.id];
      const scored = !!(r && r.home != null && r.away != null);
      if (scored) totalScored += 1;
      if (m.stage === "Group") {
        groupTotal += 1;
        if (scored) groupScored += 1;
      }
    }

    const total = normMatches.length;
    const groupPct = groupTotal ? Math.round((groupScored / groupTotal) * 100) : 0;

    return { total, totalScored, groupTotal, groupScored, groupPct };
  }, [normMatches, results]);

  const matchesPerVenue = useMemo(() => {
    const out = {};
    for (const m of normMatches) out[m.venueId] = (out[m.venueId] || 0) + 1;
    return out;
  }, [normMatches]);

  const homeVenues = useMemo(() => (venuesExpanded ? VENUES : VENUES.slice(0, 8)), [venuesExpanded]);

  const homeStats = useMemo(() => {
    const venuesCount = VENUES.length;
    const teamsCount = GROUP_IDS.length * 4;
    const matchesCount = normMatches.length;
    const koMatches = normMatches.filter((m) => m.stage !== "Group").length;
    const groupsCount = GROUP_IDS.length;
    const dates = openingMatch && finalMatch ? `${formatMonthDay(openingMatch.datetimeUTC)} – ${formatMonthDay(finalMatch.datetimeUTC)}, 2026` : "TBD";
    return { koMatches, venuesCount, teamsCount, matchesCount, groupsCount, dates };
  }, [normMatches, openingMatch, finalMatch]);

  const stickyNav = tab !== "home";

  const openingVenue = openingMatch ? venuesById[openingMatch.venueId] : null;
  const openingResolvedHome = openingMatch ? resolver.resolveTeam(openingMatch, "home") : null;
  const openingResolvedAway = openingMatch ? resolver.resolveTeam(openingMatch, "away") : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl p-4">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-2xl font-semibold tracking-tight">World Cup 2026 — Simulator</div>
            <div className="text-sm text-zinc-400">Enter scores to drive standings + bracket. Venue links open in Google Maps.</div>
          </div>
        </div>

        <div
          className={cx(
            "mt-4 flex flex-wrap items-center justify-between gap-2",
            stickyNav ? "sticky top-0 z-40 -mx-4 px-4 py-3 border-b border-zinc-900 bg-zinc-950/75 backdrop-blur" : ""
          )}
        >
          {tab === "home" ? (
            <div />
          ) : (
            <div className="flex flex-wrap gap-2">
              {[{ id: "home", label: "Home" }, { id: "schedule", label: "Matches" }, { id: "groups", label: "Standings" }, { id: "randomize", label: "Randomize" }, { id: "bracket", label: "Bracket" }].map(
                (t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={cx(
                      "rounded-2xl px-3 py-2 text-sm transition-all hover:-translate-y-0.5",
                      tab === t.id ? "bg-zinc-100 text-zinc-950" : "bg-zinc-800 hover:bg-zinc-700"
                    )}
                  >
                    {t.label}
                  </button>
                )
              )}
            </div>
          )}

          <button
            className={cx(
              "rounded-xl border px-3 py-2 text-sm transition-all hover:-translate-y-0.5",
              timeMode === "AUTO" ? "border-zinc-800 bg-zinc-900/60 text-zinc-200 hover:bg-zinc-800" : "border-amber-500/30 bg-amber-500/15 text-amber-200 hover:bg-amber-500/20"
            )}
            onClick={() => setTimeMode((p) => (p === "AUTO" ? "VENUE" : "AUTO"))}
            title={timeMode === "AUTO" ? `Using your timezone: ${clientTz}` : "Using local time at each venue"}
          >
            <span className="inline-flex items-center gap-2">
              <Watch className="h-4 w-4" />
              Time: {timeMode === "AUTO" ? `Auto (${clientTz})` : "Venue local"}
            </span>
          </button>
        </div>

        {tab === "home" ? (
          <div className="mt-4 space-y-4">
            <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-amber-500/10 via-fuchsia-500/10 to-emerald-500/10 p-6 shadow">
              <div className="pointer-events-none absolute inset-0 opacity-60">
                <svg viewBox="0 0 1200 360" className="h-full w-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="g1" cx="20%" cy="20%" r="60%">
                      <stop offset="0%" stopColor="rgba(251,191,36,0.35)" />
                      <stop offset="100%" stopColor="rgba(251,191,36,0)" />
                    </radialGradient>
                    <radialGradient id="g2" cx="80%" cy="35%" r="60%">
                      <stop offset="0%" stopColor="rgba(217,70,239,0.32)" />
                      <stop offset="100%" stopColor="rgba(217,70,239,0)" />
                    </radialGradient>
                    <radialGradient id="g3" cx="55%" cy="90%" r="70%">
                      <stop offset="0%" stopColor="rgba(16,185,129,0.28)" />
                      <stop offset="100%" stopColor="rgba(16,185,129,0)" />
                    </radialGradient>
                  </defs>
                  <rect x="0" y="0" width="1200" height="360" fill="url(#g1)" />
                  <rect x="0" y="0" width="1200" height="360" fill="url(#g2)" />
                  <rect x="0" y="0" width="1200" height="360" fill="url(#g3)" />
                  <g opacity="0.28" fill="none" stroke="rgba(255,255,255,0.35)">
                    <circle cx="160" cy="110" r="70" />
                    <circle cx="1020" cy="110" r="90" />
                    <circle cx="600" cy="300" r="120" />
                  </g>
                </svg>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-transparent to-zinc-950/70" />

              <div className="relative">
                <div className="mt-3 text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
                  Make your <span className="font-extrabold">World Cup</span> run
                </div>
                <div className="mt-2 max-w-2xl text-sm text-zinc-300 md:text-base">Enter scores, watch standings update instantly, and follow the knockout path all the way to a champion.</div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    onClick={() => setTab("schedule")}
                    className="group relative overflow-hidden rounded-xl bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-zinc-200"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />
                    <span className="relative inline-flex items-center gap-2">
                      Explore matches <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                  <button onClick={() => setTab("groups")} className="rounded-xl bg-zinc-800 px-4 py-2 text-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-700">
                    Standings
                  </button>
                  <button onClick={() => setTab("bracket")} className="rounded-xl bg-zinc-800 px-4 py-2 text-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-700">
                    Bracket
                  </button>
                  <button onClick={() => setTab("randomize")} className="rounded-xl bg-zinc-800 px-4 py-2 text-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-700">
                    <span className="inline-flex items-center gap-2">
                      <Shuffle className="h-4 w-4" />
                      Randomize
                    </span>
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4 transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                    <div className="text-xs text-zinc-400">Scores entered</div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight">{progress.totalScored}</div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-900">
                      <div className="h-full bg-zinc-100" style={{ width: `${progress.total ? Math.round((progress.totalScored / progress.total) * 100) : 0}%` }} />
                    </div>
                    <div className="mt-2 text-xs text-zinc-500">{progress.total} matches total</div>
                  </div>

                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4 transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                    <div className="text-xs text-zinc-400">Group stage</div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight">{progress.groupPct}%</div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-900">
                      <div className="h-full bg-emerald-300" style={{ width: `${progress.groupPct}%` }} />
                    </div>
                    <div className="mt-2 text-xs text-zinc-500">
                      {progress.groupScored} / {progress.groupTotal} matches
                    </div>
                  </div>

                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4 transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-zinc-400">Current podium</div>
                      <Trophy className="h-4 w-4 text-zinc-300" />
                    </div>
                    <div className="mt-3">
                      <Podium champion={champion} runnerUp={runnerUp} third={thirdPlaceWinner} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <StatsRail stats={homeStats} />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-2xl bg-zinc-900 p-4 shadow lg:col-span-2">
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <div className="text-lg font-semibold">Next up</div>
                    <div className="text-xs text-zinc-500">Times in {clientTz}. Stadium + city open Google Maps.</div>
                  </div>
                  <button onClick={() => setTab("schedule")} className="rounded-xl bg-zinc-800 px-3 py-2 text-xs transition-all hover:-translate-y-0.5 hover:bg-zinc-700">
                    View all
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {nextUpMatches.map((m) => (
                    <MatchCard key={m.id} m={m} compact />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-2xl bg-zinc-900 p-4 shadow">
                  <div className="pointer-events-none absolute inset-0 opacity-70">
                    <div className="absolute -top-24 right-[-80px] h-56 w-56 rounded-full bg-amber-500/10 blur-2xl" />
                    <div className="absolute -bottom-24 left-[-80px] h-56 w-56 rounded-full bg-fuchsia-500/10 blur-2xl" />
                  </div>

                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-lg font-semibold">Countdown</div>
                        <div className="mt-1 text-xs text-zinc-500">To opening match</div>
                      </div>
                      <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 px-3 py-2 text-xs text-zinc-300">
                        <span className="font-semibold text-zinc-100">{openingMatch ? openingMatch.id.toUpperCase() : "TBD"}</span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 text-center transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                        <div className="text-2xl font-semibold tracking-tight tabular-nums">{countdown?.days ?? "–"}</div>
                        <div className="mt-1 text-[11px] text-zinc-500">Days</div>
                      </div>
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 text-center transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                        <div className="text-2xl font-semibold tracking-tight tabular-nums">{countdown?.hours ?? "–"}</div>
                        <div className="mt-1 text-[11px] text-zinc-500">Hours</div>
                      </div>
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 text-center transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                        <div className="text-2xl font-semibold tracking-tight tabular-nums">{countdown?.mins ?? "–"}</div>
                        <div className="mt-1 text-[11px] text-zinc-500">Minutes</div>
                      </div>
                      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 text-center transition-all hover:-translate-y-0.5 hover:border-zinc-700">
                        <div className="text-2xl font-semibold tracking-tight tabular-nums">{countdown?.secs ?? "–"}</div>
                        <div className="mt-1 text-[11px] text-zinc-500">Seconds</div>
                      </div>
                    </div>

                    {openingMatch ? (
                      <div className="mt-4 relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 shadow-sm">
                        <div className={cx("absolute inset-x-0 top-0 h-[2px]", stageAccentBarCls(openingMatch.stage))} />

                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <StagePill stage={openingMatch.stage} />
                              {openingMatch.group ? <span className="text-xs text-zinc-400">Group {openingMatch.group}</span> : null}
                            </div>

                            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                              <div className="inline-flex items-center gap-1">
                                <Calendar className="h-4 w-4 text-zinc-500" />
                                <span>{formatDateTime(openingMatch.datetimeUTC, clientTz)}</span>
                              </div>
                              <a
                                href={googleMapsLinkForVenue(openingVenue, "stadium")}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-zinc-200"
                                title="Open in Google Maps"
                              >
                                <Landmark className="h-4 w-4 text-zinc-500" />
                                <span className="truncate">{openingVenue?.fifaName || openingVenue?.stadium || "TBD"}</span>
                              </a>
                              <a
                                href={googleMapsLinkForVenue(openingVenue, "city")}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-zinc-200"
                                title="Open in Google Maps"
                              >
                                <MapPin className="h-4 w-4 text-zinc-500" />
                                <span className="truncate">{openingVenue?.city || "TBD"}</span>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto] items-center gap-2">
                          <div className="flex items-center justify-center">
                            <Flag team={openingResolvedHome} />
                          </div>
                          <div className="min-w-0 text-sm whitespace-normal break-words leading-snug">{openingResolvedHome}</div>
                          <div className="text-xs font-semibold text-zinc-500">vs</div>
                          <div className="min-w-0 text-right text-sm whitespace-normal break-words leading-snug">{openingResolvedAway}</div>
                          <div className="flex items-center justify-center">
                            <Flag team={openingResolvedAway} />
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>

                <Legend />
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900 p-4 shadow">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <div className="text-lg font-semibold">Host venues</div>
                  <div className="text-xs text-zinc-500">Click a stadium or city to open Google Maps.</div>
                </div>
                <button onClick={() => setVenuesExpanded((v) => !v)} className="rounded-xl bg-zinc-800 px-3 py-2 text-xs transition-all hover:-translate-y-0.5 hover:bg-zinc-700">
                  {venuesExpanded ? "Show fewer" : "Show all"}
                </button>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                {homeVenues.map((v) => (
                  <div key={v.id} className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-950/55">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">{v.fifaName}</div>
                        <div className="mt-1 text-xs text-zinc-500 truncate">{v.city}</div>
                      </div>
                      <div className="rounded-full bg-zinc-900 px-2 py-1 text-[11px] text-zinc-300">{matchCountLabel(matchesPerVenue[v.id] || 0)}</div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <a href={googleMapsLinkForVenue(v, "stadium")} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-zinc-200" title="Open stadium in Google Maps">
                        <Landmark className="h-4 w-4 text-zinc-500" />
                        <span className="truncate">{v.stadium}</span>
                      </a>
                      <a href={googleMapsLinkForVenue(v, "city")} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-1 transition-colors hover:text-zinc-200" title="Open city in Google Maps">
                        <MapPin className="h-4 w-4 text-zinc-500" />
                        <span className="truncate">{v.city}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              {[{ id: "home", label: "Home" }, { id: "schedule", label: "Matches" }, { id: "groups", label: "Standings" }, { id: "randomize", label: "Randomize" }, { id: "bracket", label: "Bracket" }].map(
                (t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={cx(
                      "rounded-2xl px-3 py-2 text-sm transition-all hover:-translate-y-0.5",
                      tab === t.id ? "bg-zinc-100 text-zinc-950" : "bg-zinc-800 hover:bg-zinc-700"
                    )}
                  >
                    {t.label}
                  </button>
                )
              )}
            </div>
          </div>
        ) : null}

        {tab === "schedule" ? (
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl bg-zinc-900 p-4 shadow">
                <div className="text-lg font-semibold">Filters</div>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div>
                    <div className="text-xs text-zinc-400">Stage</div>
                    <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)} className="mt-1 w-full rounded-xl bg-zinc-800 px-3 py-2 text-sm outline-none">
                      {stages.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <div className="text-xs text-zinc-400">Search</div>
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Team, venue, city, match id…"
                      className="mt-1 w-full rounded-xl bg-zinc-800 px-3 py-2 text-sm outline-none ring-1 ring-zinc-700 transition-colors focus:ring-zinc-500"
                    />
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3 text-xs text-zinc-400">
                    Showing <span className="font-semibold text-zinc-200">{filteredSchedule.length}</span> of {normMatches.length} matches.
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3 text-xs text-zinc-400">
                    Slot badges (e.g., <span className="font-mono">2A</span>, <span className="font-mono">3ABCDF</span>, <span className="font-mono">W73</span>) stay visible alongside resolved team names.
                  </div>
                </div>
              </div>

              <Legend />
            </div>

            <div className="rounded-2xl bg-zinc-900 p-4 shadow">
              <div className="flex items-center justify-between">
                <div className="text-lg font-semibold">Matches</div>
                <div className="text-xs text-zinc-500">Scores entered here feed into Standings + Bracket.</div>
              </div>
              <div className="mt-4 space-y-6">
                {scheduleSections.map((sec) => (
                  <div key={sec.key}>
                    <div className="mb-2 flex items-end justify-between gap-2">
                      <div className="text-sm font-semibold">{sec.title}</div>
                      <div className="text-xs text-zinc-500">{sec.matches.length} matches</div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      {sec.matches.map((m) => (
                        <MatchCard key={m.id} m={m} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {tab === "groups" ? (
          <div className="mt-4 space-y-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {GROUP_IDS.map((g) => {
                const rows = standingsByGroup[g] || [];
                return (
                  <div key={g} className="rounded-2xl bg-zinc-900 p-4 shadow">
                    <div className="flex items-center justify-between">
                      <div className="text-lg font-semibold">Group {g}</div>
                      <div className="text-xs text-zinc-500">Top 2 advance</div>
                    </div>
                    <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-800">
                      <table className="min-w-[720px] w-full text-xs">
                        <thead className="bg-zinc-950/60 text-zinc-300">
                          <tr>
                            <th className="px-2 py-2 text-left">#</th>
                            <th className="px-2 py-2 text-left">Team</th>
                            <th className="px-2 py-2 text-right">Pts</th>
                            <th className="px-2 py-2 text-right">MP</th>
                            <th className="px-2 py-2 text-right">W</th>
                            <th className="px-2 py-2 text-right">D</th>
                            <th className="px-2 py-2 text-right">L</th>
                            <th className="px-2 py-2 text-right">GF</th>
                            <th className="px-2 py-2 text-right">GA</th>
                            <th className="px-2 py-2 text-right">GD</th>
                            <th className="px-2 py-2 text-right">FP</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((r, idx) => (
                            <tr key={r.team} className={cx("border-t border-zinc-800", idx < 2 ? "bg-emerald-950/20" : idx === 2 ? "bg-amber-950/20" : "")}>
                              <td className="px-2 py-2 text-zinc-400">{idx + 1}</td>
                              <td className="px-2 py-2">
                                <div className="flex items-center gap-2">
                                  <Flag team={r.team} />
                                  <div className="min-w-0 break-words leading-snug">{r.team}</div>
                                </div>
                              </td>
                              <td className="px-2 py-2 text-right font-semibold">{r.pts}</td>
                              <td className="px-2 py-2 text-right">{r.mp}</td>
                              <td className="px-2 py-2 text-right">{r.w}</td>
                              <td className="px-2 py-2 text-right">{r.d}</td>
                              <td className="px-2 py-2 text-right">{r.l}</td>
                              <td className="px-2 py-2 text-right">{r.gf}</td>
                              <td className="px-2 py-2 text-right">{r.ga}</td>
                              <td className="px-2 py-2 text-right">{r.gd}</td>
                              <td className="px-2 py-2 text-right">
                                <input
                                  className="w-14 rounded-lg bg-zinc-900 px-2 py-1 text-right text-xs text-zinc-100 outline-none ring-1 ring-zinc-800 transition-colors focus:ring-zinc-600"
                                  value={fairPlay[normalizeTeamName(r.team)] ?? 0}
                                  onChange={(e) => setFairPlayForTeam(r.team, e.target.value)}
                                  inputMode="numeric"
                                  aria-label={`${r.team} fair play points`}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-2xl bg-zinc-900 p-4 shadow lg:col-span-2">
                <div className="text-lg font-semibold">Best 3rd-place (top 8 qualify)</div>
                <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-800">
                  <table className="min-w-[720px] w-full text-sm">
                    <thead className="bg-zinc-950/60 text-zinc-300">
                      <tr>
                        <th className="px-2 py-2 text-left">Rank</th>
                        <th className="px-2 py-2 text-left">Team</th>
                        <th className="px-2 py-2 text-right">Pts</th>
                        <th className="px-2 py-2 text-right">GD</th>
                        <th className="px-2 py-2 text-right">GF</th>
                        <th className="px-2 py-2 text-right">FP</th>
                      </tr>
                    </thead>
                    <tbody>
                      {thirdRanking.map((r, idx) => (
                        <tr key={r.group} className={cx("border-t border-zinc-800", idx < 8 ? "bg-emerald-950/20" : "")}>
                          <td className="px-2 py-2 text-zinc-400">{idx + 1}</td>
                          <td className="px-2 py-2">
                            <div className="flex items-center gap-2">
                              <Flag team={r.team} />
                              <div className="min-w-0">
                                <div className="min-w-0 break-words leading-snug">{r.team}</div>
                                <div className="text-xs text-zinc-500">Group {r.group}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-2 py-2 text-right">{r.pts}</td>
                          <td className="px-2 py-2 text-right">{r.gd}</td>
                          <td className="px-2 py-2 text-right">{r.gf}</td>
                          <td className="px-2 py-2 text-right">{r.fairPlay ?? 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-2xl bg-zinc-900 p-4 shadow">
                <div className="text-lg font-semibold">Summary</div>
                <div className="mt-3 space-y-3">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3 text-xs text-zinc-300">
                    <div>
                      <span className="text-zinc-400">Qualifying 3rd-place groups:</span> {bestThirdGroups.join(", ")}
                    </div>
                    <div className="mt-1">
                      <span className="text-zinc-400">Third-place slots solved:</span> {thirdAssignment ? "Yes" : "No"}
                    </div>
                    <div className="mt-1 text-zinc-500">Order: points → GD → GF → head-to-head (subset) → fair play → draw.</div>
                  </div>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/40 p-3 text-xs text-zinc-300">
                    <div className="font-semibold text-zinc-100">Fair play input</div>
                    <div className="mt-1 text-zinc-400">Edit FP directly in each group standings table (FP column).</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {tab === "randomize" ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl bg-zinc-900 p-4 shadow">
              <div className="text-lg font-semibold">Randomize</div>
              <div className="mt-1 text-xs text-zinc-500">Group randomize clears knockout scores to avoid mismatches.</div>

              {lastRandomizeLabel ? <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/40 p-3 text-xs text-zinc-300">{lastRandomizeLabel}</div> : null}

              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <div className="text-sm font-medium text-zinc-300">By group</div>
                  <div className="mt-2 grid grid-cols-4 gap-2 md:grid-cols-6">
                    {GROUP_IDS.map((g) => (
                      <button key={g} className="rounded-xl bg-zinc-800 px-3 py-2 text-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-700" onClick={() => randomizeGroup(g)}>
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
                    <button className="rounded-xl bg-zinc-800 px-3 py-2 text-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-700" onClick={randomizeAllGroups}>
                      Randomize all groups
                    </button>
                    <button className="rounded-xl bg-zinc-100 px-3 py-2 text-sm font-semibold text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-zinc-200" onClick={randomizeTournament}>
                      Randomize tournament (pick champion)
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-end">
                  <button className="w-full rounded-xl bg-zinc-800 px-3 py-2 text-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-700" onClick={resetAll}>
                    <span className="inline-flex items-center justify-center gap-2">
                      <RotateCcw className="h-4 w-4" />
                      Reset all
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-900 p-4 shadow">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-lg font-semibold">Preview</div>
                  <div className="text-xs text-zinc-500">Go to Bracket to see knockout paths and the champion bracket.</div>
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3">
                  <Podium champion={champion} runnerUp={runnerUp} third={thirdPlaceWinner} />
                </div>
              </div>

              {previewMode === "group" ? (
                <div className="mt-3">
                  <div className="text-sm font-semibold">Group {previewGroup} matches</div>
                  <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                    {previewGroupMatches.map((m) => (
                      <GroupMatchRow key={m.id} m={m} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-3">
                  <div className="text-sm font-semibold">All groups (A–L)</div>
                  <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {allGroupMatches.map(({ group, matches }) => (
                      <div key={group} className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3">
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-semibold">Group {group}</div>
                          <div className="text-xs text-zinc-500">{matches.length} matches</div>
                        </div>
                        <div className="mt-3 grid grid-cols-1 gap-3">
                          {matches.map((m) => (
                            <GroupMatchRow key={m.id} m={m} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : null}

        {tab === "bracket" ? (
          <div className="mt-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-2xl bg-zinc-900 p-4 shadow">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="text-lg font-semibold">Knockout bracket</div>
                    <div className="text-sm text-zinc-400">
                      Enter scores; winners propagate through <span className="font-mono">Wxx</span> / <span className="font-mono">RUxx</span> placeholders.
                    </div>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-3">
                    <Podium champion={champion} runnerUp={runnerUp} third={thirdPlaceWinner} />
                  </div>
                </div>
              </div>

              <Legend />
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-950/40 p-4">
              <div className="flex min-w-[1100px] gap-4">
                {KO_STAGES.map((s) => (
                  <div key={s} className={cx("w-[340px] shrink-0 rounded-2xl border border-zinc-800/80 p-3", stagePanelTintCls(s))}>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="text-sm font-semibold">{s}</div>
                      <StagePill stage={s} />
                    </div>
                    <div className="space-y-3">
                      {bracketByStage[s].map((m) => (
                        <MatchCard key={m.id} m={m} compact />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-6 text-xs text-zinc-500">Preview prototype — not an official FIFA product.</div>
      </div>
    </div>
  );
}
