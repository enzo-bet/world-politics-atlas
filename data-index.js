// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  government: { n: "Forms of government", count: 153, min: 8, person: 0, f: ["Opposite of"] },
  ideology: { n: "Political ideologies", count: 432, min: 12, person: 0, f: ["Founded by", "Political position"] },
  party: { n: "Political parties", count: 502, min: 25, person: 0, f: ["Ideology", "Position", "Founded by"] },
  legislature: { n: "Parliaments and legislatures", count: 304, min: 15, person: 0, f: ["Seat"] },
  court: { n: "Supreme and international courts", count: 75, min: 10, person: 0, f: ["Seat"] },
  constitution: { n: "Constitutions", count: 193, min: 10, person: 0, f: ["Signed by"] },
  intorg: { n: "International organizations", count: 210, min: 20, person: 0, f: ["Headquarters", "Members"] },
  movement: { n: "Political and social movements", count: 277, min: 15, person: 0, f: ["Ideology", "Founded by"] },
  protest: { n: "Protests and uprisings", count: 228, min: 15, person: 0, f: ["Place"] },
  election: { n: "Elections and referendums", count: 204, min: 25, person: 0, f: ["Winner"] },
  electoral: { n: "Voting systems", count: 89, min: 5, person: 0, f: ["Named after"] },
  politician: { n: "Politicians and leaders", count: 805, min: 80, person: 1, f: ["Party", "Offices"] },
  activist: { n: "Activists", count: 83, min: 45, person: 1, f: ["Known for", "Awards"] },
  thinker: { n: "Political scientists and theorists", count: 206, min: 20, person: 1, f: ["Known for", "Awards"] }
};
