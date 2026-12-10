import type { MessageTree } from "../../translate";
import type { heroes as en } from "../en/heroes";

export const heroes: MessageTree<typeof en> = {
  compare: {
    metaTitle: "Unsaon ka ikumpara",
    link: "Unsaon ka ikumpara",
    back: "Imong mga hero",
    kicker: "Imong mga hero",
    title: "Unsaon ka ikumpara",
    description:
      "Imong mga duwa sa matag hero batok sa mga player nga parehas nimo og rank sa parehas nga hero, sa parehas nga gitas-on sa duwa: parehas ba kamo og farm, away ug pagpabiling buhi?",
    against: "Ikumpara sa",
    yourRank: "Imong rank",
    rankAbove: "Ang rank nga mas taas",
    topBracket:
      "Naa ka sa pinakataas nga bracket (Divine–Immortal), mao nga walay mas taas nga rank nga matandi: gihiusa sa STRATZ ang Divine ug Immortal.",
    summary: "Imong pinakadakong kulang ug imong pinakakusog",
    teaser: {
      kicker: "Batok sa imong rank",
      title: "Asa ka kumpara sa {rank}",
      link: "Tan-awa ang pagtandi sa matag hero",
    },
    workOn: "Pauswagon",
    strength: "Imong labaw",
    gap: {
      lastHits: {
        better: "{hero}: mas daghan og {pct}% ang imong last hits kaysa mga {rank} player",
        worse: "{hero}: mas gamay og {pct}% ang imong last hits kaysa mga {rank} player",
      },
      fights: {
        better: "{hero}: mas daghan og {pct}% ang imong kills + assists kaysa mga {rank} player",
        worse: "{hero}: mas gamay og {pct}% ang imong kills + assists kaysa mga {rank} player",
      },
      deaths: {
        better: "{hero}: mas gamay og {pct}% ang imong deaths kaysa mga {rank} player",
        worse: "{hero}: mas daghan og {pct}% ang imong deaths kaysa mga {rank} player",
      },
    },
    numbers: "Ikaw {yours} · sila {theirs} (matag duwa, parehas nga gitas-on)",
    heroesTitle: "Batok sa mga {rank} player",
    games: { one: "1 ka duwa", other: "{n} ka duwa" },
    stats: { lastHits: "Last hits", fights: "Kills + assists", deaths: "Deaths" },
    brackets: {
      HERALD_GUARDIAN: "Herald–Guardian",
      CRUSADER_ARCHON: "Crusader–Archon",
      LEGEND_ANCIENT: "Legend–Ancient",
      DIVINE_IMMORTAL: "Divine–Immortal",
    },
    locked: {
      one: "Sa Plus, 1 pa ka hero nimo ang ikumpara.",
      other: "Sa Plus, {n} pa ka hero nimo ang ikumpara.",
    },
    seePlus: "Tan-awa ang Plus",
    method:
      "Imong mga public game sa katapusang {days} ka adlaw (15 minutos o labaw; mga hero nga adunay 5+ ka duwa), batok sa average sa katapusang tibuok semana sa mga duwa niadtong rank sa STRATZ, gikuha sa gitas-on sa matag duwa nimo. Apil sa average sa rank ang ilang mga pildi, mao nga ang player nga kanunay modaog mas taas sa kills ug assists.",
    fromImported:
      "Wala motubag ang OpenDota karon, mao nga ang mga dula nga na-import na sa Dota Den ang gigamit. Walay last hits kadto, mao nga kills + assists ug deaths ra ang gitandi.",
    status: {
      unranked:
        "Kinahanglan ang imong rank medal aron makakumpara: duwaa ang imong calibration games (o ipakita sa publiko ang imong rank sa Dota), dayon balik.",
      unavailable:
        "Dili available karon ang mga average sa rank. Sulayi pag-usab human sa pipila ka minuto.",
      no_games:
        "Dili ma-load ang imong mga dula: wala motubag ang OpenDota karon. Sulayi pag-usab sa pipila ka minuto.",
      too_few:
        "Pagdula og labing menos 5 ka duwa (15 minutos o labaw) sa usa ka hero sa katapusang 60 ka adlaw aron ikumpara kini.",
    },
  },
  title: "Mga hero",
  counts: {
    kills: { one: "1 ka patay", other: "{n} ka patay" },
    games: { one: "1 ka duwa", other: "{n} ka duwa" },
    heroes: { one: "1 ka hero", other: "{n} ka hero" },
    matches: { one: "1 ka match", other: "{n} ka match" },
    importedGames: { one: "1 ka na-import nga duwa", other: "{n} ka na-import nga duwa" },
    olderGames: { one: "1 ka mas karaang duwa", other: "{n} ka mas karaang duwa" },
    enemyHeroes: { one: "1 ka kaaway nga hero", other: "{n} ka kaaway nga hero" },
    alliedHeroes: { one: "1 ka kauban nga hero", other: "{n} ka kauban nga hero" },
    wins: { one: "1 ka daog", other: "{n} ka daog" },
    losses: { one: "1 ka pildi", other: "{n} ka pildi" },
  },
  tooFewToJudge: "kulang pa aron mahibal-an",
  unavailable: {
    laneData: {
      busy: "Daghan kaayong request sa OpenDota karon, mao nga dili ma-load ang lane data. Sulayi pag-usab human sa usa ka minuto.",
      down: "Dili available ang lane data karon. Sulayi pag-usab unya.",
    },
    publicHeroStats: {
      busy: "Daghan kaayong request sa OpenDota karon, mao nga dili ma-load ang public hero stats. Sulayi pag-usab human sa usa ka minuto.",
      down: "Dili available ang public hero stats karon. Sulayi pag-usab unya.",
    },
    itemData: {
      busy: "Daghan kaayong request sa OpenDota karon, mao nga dili ma-load ang item data. Sulayi pag-usab human sa usa ka minuto.",
      down: "Dili available ang item data karon. Sulayi pag-usab unya.",
    },
    matchups: {
      busy: "Daghan kaayong request sa OpenDota karon, mao nga dili ma-load ang matchups. Sulayi pag-usab human sa usa ka minuto.",
      down: "Dili available ang matchups karon. Sulayi pag-usab unya.",
    },
  },
  index: {
    kicker: "Mga hero",
    title: "Imong mga hero",
    description:
      "{heroes} sa imong {games}. Ablihi ang usa ka hero aron makita ang imong record, trend, matchups ug items niini.",
    descriptionEmpty:
      "Mogawas diri ang mga hero nga imong gidula kung na-import na ang imong mga match.",
    emptyTitle: "Wala pay hero",
    emptyBody:
      "Makita dinhi ang mga hero nga imong gidula kung na-import na ang imong mga duwa. Ang imong overview ang mosugod sa import ug didto nimo makita kung unsa na kini.",
    emptyLink: "Adto sa overview",
    loading: "Gi-load ang mga hero",
    loadingSuggestions: "Gi-load ang mga gisugyot nga hero",
    loadingLanes: "Gi-load kung asa ka nagdula",
    error: "Naay sayop sa pag-load sa imong mga hero",
    tools: {
      title: "Susiha ang imong dula",
      plus: "Plus",
      compare: "Imong mga hero nga magkatupad: win rate, KDA ug porma",
      matchups: "Mga hero nga kanunay mopildi nimo, ug ang imong mapildi",
      splits: "Imong record kada patch, posisyon, oras sa adlaw, gitas-on sa dula ug uban pa",
      laning: "Last hits, denies ug gold sa 10:00 batok sa imong kontra sa lane",
      items: "Unsa imong buhaton, kanus-a nimo mahuman, ug imong record niini",
      benchmarks: "Imong gold, XP, last hits ug damage batok sa uban sa samang hero",
      wards: "Asa ka magbutang og ward, unsa kadugay kini, ug ang mga rune nga imong kuhaon",
      deaths: "Kanus-a, asa ug kang kinsa ka mamatay",
    },
  },
  grid: {
    label: "Mga hero nga imong nadula na",
    cardLabel: "{name}: {games}, {rate} win rate",
  },
  banner: {
    label: "Hero",
    kicker: "Imong hero",
    detailsUnavailable: "Dili available ang detalye sa hero",
    allMatches: "Tanang {matches} gamit si {name}",
    proGuide: "Pro guide para kang {name}",
  },
  trend: {
    kicker: "Sa paglabay sa panahon",
    title: "Trend sa win rate",
    byPatch: "Imong win rate gamit si {hero}, gibahin sumala sa patch.",
    byMonth:
      "Imong win rate gamit si {hero}, gibahin sumala sa bulan. Gibahin ra namo sumala sa patch kung ang imong mga duwa naglangkob sa labing menos duha ka patch ug nahibal-an ang patch sa kadaghanan niini.",
    faded: "Ang mga luspad nga bar kulang pa sa {n} ka duwa: kulang pa aron mahibal-an. ",
    noPatch: "Wala giapil ang {games} nga walay nahibal-ang patch. ",
    older: "Wala gipakita ang {games}.",
    empty: "Wala pay duwa nga ikapakita.",
    byPatchLabel: "Sumala sa patch",
    byMonthLabel: "Sumala sa bulan",
    barTitle: "{label}: {rate} sa {games}",
  },
  highRank: {
    kicker: "Public nga duwa",
    title: "High-rank win rate",
    footer: "Gihiusa ang Ancient, Divine ug Immortal sa public high-rank games (OpenDota).",
    over: "sa {games} ka public high-rank nga duwa gamit si {hero}",
    tooFew: "Naa kay {games} gamit si {hero}: kulang pa aron ikumpara (kinahanglan og {min}+).",
    above: "Mas taas ka og {delta} points niana.",
    below: "Mas ubos ka og {delta} points niana.",
    none: "Walay public high-rank nga duwa gamit si {name} nga ikumpara.",
  },
  matchups: {
    kicker: "Matchups",
    title: "Kinsa imong gidaog ug kinsa ang nakapildi nimo gamit si {hero}",
    footer:
      "Gikan sa imong {games} gamit si {hero} sa OpenDota. Wala giapil ang mga hero nga imong naatubang og kulang sa {min} ka duwa ({enemies}, {allies}).",
    beat: "Imong gidaog",
    loseTo: "Nakapildi nimo",
    winWith: "Modaog ka kauban",
    emptyBeat:
      "Walay kaaway nga hero nga adunay {min}+ ka duwa diin modaog ka sa katunga o labaw pa.",
    emptyLoseTo: "Walay kaaway nga hero nga adunay {min}+ ka duwa diin mas kanunay kang mapildi.",
    emptyWinWith:
      "Walay kauban nga hero nga adunay {min}+ ka duwa diin modaog ka sa katunga o labaw pa.",
  },
  wards: {
    metaTitle: "Imong mga ward ug rune",
    link: "Imong mga ward ug rune",
    kicker: "Imong mga hero",
    title: "Imong mga ward ug rune",
    description:
      "Asa ug kanus-a ka mag-ward, ug unsa ka dugay molungtad ang imong mga observer, gikan sa imong pinakabag-ong parsed nga dula.",
    heroLabel: "Hero",
    none: "Wala pay parsed nga dula nga adunay ward data. Pipila kada adlaw ang mabasa human ma-parse (Plus: hangtod 100 kada adlaw); ablihi ang usa ka dula ug pindota ang “Get detailed stats” aron ma-parse ang replay niini.",
    gamesRead:
      "Gikan sa {games}: imong pinakabag-ong parsed nga dula nga adunay ward data, {warded} nga adunay bisan usa ka ward.",
    tiles: {
      label: "Imong batasan sa ward",
      observers: "Observer kada dula",
      observersDetail: "{n} ang gibutang",
      sentries: "Sentry kada dula",
      sentriesDetail: "{n} ang gibutang",
      life: "Kinabuhi sa observer",
      lifeDetail:
        "Kasagarang gidugayon, sa {n} nga nahibal-an ang katapusan (tibuok kinabuhi 6:00)",
      lifeFew: "Kinahanglan og {min} ka observer nga nahibal-an ang katapusan ({n} pa lang)",
      destroyed: "Naguba nga observer",
      destroyedDetail: "Natangtang sa wala pa mahuman ang 6:00",
      first: "Unang observer",
      firstDetail: "Kasagarang oras sa imong unang observer",
      firstNone: "Wala pay observer",
    },
    map: {
      title: "Mapa sa imong mga ward",
      description:
        "Tanang ward nga imong gibutang niining mga dulaa, sa karon nga mapa. Bulawan: observer; asul: sentry. Luspad: naguba sulod sa usa ka minuto.",
      kind: "Mga ward",
      kinds: { all: "Tanang ward", observer: "Observer", sentry: "Sentry" },
      side: "Kilid",
      sides: { all: "Duha ka kilid", radiant: "Isip Radiant", dire: "Isip Dire" },
      window: "Oras",
      label: "{n} ka ward sa mapa",
      ward: "{kind} sa {time}",
      lasted: ", milungtad {time}",
      empty: "Walay ward niini nga filter.",
    },
    runes: {
      title: "Imong mga rune",
      description:
        "Mga rune nga imong gikuha sa {n} niining mga dula (dili apil ang mga dula nga nabasa sa wala pa gitipigan ang rune).",
      none: "Wala pay rune data. Gibasa pag-usab ang imong mga parsed nga dula para sa rune, pipila kada adlaw (Plus: hangtod 100 kada adlaw), mao nga mapuno kini sa sunod nga mga adlaw.",
      tiles: {
        bounty: "Bounty rune kada dula",
        bountyDetail: "Bulawan para nimo ug sa imong team",
        horn: "Bounty sa sinugdanan",
        hornDetail: "Mga dula nga nikuha ka og bounty sa unang minuto",
        few: "Kinahanglan og {min} ka dula nga adunay rune data ({n} pa lang)",
        power: "Power rune kada dula",
        powerDetail: "{n} kada dula sa wala pa ang 10:00",
        wisdom: "Wisdom rune kada dula",
        wisdomDetail: "Experience shrine, gikan sa 7:00",
        water: "Water rune kada dula",
        waterDetail: "Ang mga river rune sa 2:00 ug 4:00",
      },
      byKind: "Mga power rune nga imong gikuha",
      kinds: {
        double_damage: "Double Damage",
        haste: "Haste",
        illusion: "Illusion",
        invisibility: "Invisibility",
        regeneration: "Regeneration",
        arcane: "Arcane",
        shield: "Shield",
      },
    },
    footnote:
      "Gibasa gikan sa ward logs sa imong parsed nga replay; walay gitag-an. Ang ward nga walay narekord nga katapusan (nagbarog pa sa pagkahuman sa dula) giihap sa pagbutang apan dili sa kinabuhi o pagkaguba.",
  },
  deaths: {
    metaTitle: "Imong mga kamatayon",
    link: "Imong mga kamatayon",
    kicker: "Imong mga hero",
    title: "Imong mga kamatayon",
    description:
      "Kanus-a ka mamatay sa duwa ug unsang mga hero ang mopatay nimo, gikan sa imong pinakabag-ong parsed nga mga duwa.",
    none: "Wala pay parsed nga duwa nga adunay kill log. Pipila ka parsed nga duwa ang basahon matag adlaw (Plus: hangtod 100 matag adlaw), busa mapuno kini sa sunod nga mga adlaw; ablihi ang usa ka match ug pindota ang “Get detailed stats” aron ma-parse ang replay niini.",
    gamesRead: "Gikan sa {games}: imong pinakabag-ong parsed nga mga duwa nga adunay kill log.",
    tiles: {
      label: "Mubo nga sumada sa imong mga kamatayon",
      perGame: "Kamatayon matag duwa",
      splitDetail: "{wins} sa mga daog, {losses} sa mga pildi",
      splitFew:
        "Kinahanglan og {min} ka daog ug {min} ka pildi ({wins} daog, {losses} pildi sa pagkakaron)",
      laning: "Kamatayon sa wala pa ang 10:00",
      laningDetail:
        "Matag duwa; walay hero nga nakapatay nimo sa wala pa ang 10:00 sa {share} sa mga duwa",
      few: "Kinahanglan og {min} ka duwa ({n} sa pagkakaron)",
      first: "Unang kamatayon",
      firstDetail: "Kasagarang oras nga una ka mapatay sa hero",
      heroShare: "Gipatay sa hero",
      heroShareDetail: "Ang uban: creep, tower, neutral, Roshan ug deny",
    },
    phases: {
      title: "Kanus-a ka mamatay",
      description:
        "Kamatayon sa hero matag 10 ka minuto nga gidula sa matag bahin sa duwa (ang oras ra nga tinuod nga gidula ang giihap).",
      laning: "0–10 min",
      early: "10–20 min",
      mid: "20–30 min",
      late: "30+ min",
    },
    killers: {
      title: "Kinsa ang kanunay mopatay nimo",
      description:
        "Mga kaaway nga hero nga labing daghang higayon nakapatay nimo niining mga duwa.",
      none: "Walay hero nga nakapatay nimo niining mga duwa.",
      row: "{kills} sa {games}",
    },
    footnote:
      "Gibasa gikan sa mga kill log sa imong parsed nga mga replay; walay gitag-an. Ang patay sa summon o illusion giihap sa hero niini kung giingon sa replay, kung dili sa uban.",
  },
  myItems: {
    metaTitle: "Imong mga item",
    link: "Imong mga item",
    kicker: "Imong mga hero",
    title: "Imong mga item",
    description:
      "Ang mga item nga kanunay nimong mahuman sa tanan nimong hero, kanus-a nimo kasagaran mahuman, ug imong record kung naa ug wala niini.",
    none: "Wala pay parsed nga dula nga adunay item timing. Pipila ka parsed nga dula ang gibasa matag adlaw (Plus: hangtod 100 matag adlaw), busa mapuno kini sa sunod nga mga adlaw; ablihi ang usa ka match ug pindota ang “Get detailed stats” aron ma-parse ang replay niini.",
    gamesRead: "Gikan sa {games}: imong pinakabag-ong parsed nga dula.",
    tiles: {
      label: "Sumaryo sa imong mga item",
      first: "Unang item",
      firstDetail:
        "Imong kasagarang unang nahuman nga item, sa {games}; kasagaran mahuman sa {time}",
      firstTime: "Nahuman ang unang item",
      firstTimeDetail: "Kasagarang oras nga mahuman ang imong unang item, bisan unsa pa kini",
      perGame: "Item matag dula",
      perGameDetail: "Mga nahuman nga item (walay consumable o parts)",
      few: "Kinahanglan og {min} ka dula ({n} pa karon)",
    },
    list: {
      title: "Ang imong gibuhat",
      description:
        "Mga item nga nahuman sa {min}+ niini nga mga dula, ang kanunay una: kanus-a nimo kasagaran mahuman ug imong win rate kung naa ug wala niini.",
      label: "Imong kanunay nga gibuhat nga mga item",
      none: "Wala pay item nga nahuman sa {min} o labaw pa niini nga mga dula.",
      row: "{games} · kasagaran mahuman sa {time}",
      record: "Win rate kung naa: {with} · kung wala: {without}",
      withoutFew: "kulang ang dula nga wala niini",
      on: "Kasagaran sa",
    },
    footnote:
      "Gibasa gikan sa purchase log sa imong parsed nga replay. Ang naa ug wala kay kalambigitan lang sa imong mga dula (adunay mga hero nga mas modaog ug lahi ang paliton), dili pruweba nga ang item ang nagpadaog.",
  },
  myBench: {
    metaTitle: "Imong mga benchmark",
    link: "Imong mga benchmark",
    kicker: "Imong mga hero",
    title: "Imong mga benchmark",
    description:
      "Giunsa pagtandi sa imong gold, XP, last hits ug damage sa mga dula sa ubang player sa samang hero, gikan sa imong pinakabag-ong na-analyse nga mga dula.",
    none: "Wala pay dula nga adunay benchmark. Gibasa kini uban sa imong mga parsed game, pipila kada adlaw (Plus: hangtod 100 kada adlaw), mao nga mapuno kini sa sunod nga mga adlaw; ablihi ang usa ka match ug gamita ang “Get detailed stats” aron ma-parse ang replay niini.",
    gamesRead: "Gikan sa {games}: imong pinakabag-ong na-analyse nga mga dula.",
    strongest: "Pinakakusog:",
    weakest: "Mapauswag pa:",
    stats: {
      title: "Sa tanan nimong hero",
      description:
        "Imong kasagaran (median) nga percentile: ang bahin sa mga dula sa samang hero nga imong nalabwan. Ang 50% ang tunga.",
      label: "Imong mga percentile",
      betterThan: "mas maayo sa {pct}%",
      atRank: " · {pct}% sa imong rank",
      few: "Kinahanglan og {min} ka dula ({n} pa lang)",
      trend: "Katapusang 10 ka dula: {recent}% · kaniadto: {earlier}%",
      bar: "{stat}: mas maayo sa {pct}% sa mga dula sa imong mga hero",
    },
    heroes: {
      title: "Kada hero",
      description:
        "Mga hero nga adunay {min} o labaw pa niini nga mga dula: imong median percentile sa matag stat.",
      caption: "Imong median percentile kada hero",
      hero: "Hero",
      games: "Dula",
      gold: "Gold",
      xp: "XP",
      lastHits: "Last hits",
      damage: "Damage",
      none: "Wala pay hero nga adunay {min} niini nga mga dula.",
    },
    footnote:
      "Gikan sa OpenDota ang mga percentile, batok sa bag-ohay nga publikong mga dula sa matag hero (ug sa rank sa match kung naa). Nagdepende sa role ug gitas-on sa dula ang mga per-minute nga numero: ubos gyud ang gold sa support.",
  },
  laning: {
    metaTitle: "Imong laning",
    link: "Imong laning",
    kicker: "Imong mga hero",
    title: "Imong laning",
    description:
      "Imong last hit, deny ug gold sa 10:00 batok sa imong mga kontra sa lane, gikan sa imong pinakabag-ong parsed nga dula.",
    none: "Wala pay parsed nga dula nga adunay laning data. Pipila ka parsed nga dula ang gibasa matag adlaw (Plus: hangtod 100 matag adlaw), busa mapuno kini sa sunod nga mga adlaw; ablihi ang usa ka match ug pindota ang “Get detailed stats” aron ma-parse ang replay niini.",
    gamesRead: "Gikan sa {games}: imong pinakabag-ong parsed nga dula nga miabot og 10:00.",
    tiles: {
      label: "Sumaryo sa imong laning",
      lastHits: "Last hit sa 10:00",
      lastHitsDetail: "{denies} deny · {gold} gold nga nakuha (kasagarang dula)",
      few: "Kinahanglan og {min} ka dula ({n} pa karon)",
      vsOpponent: "Abante sa kontra sa lane",
      vsOpponentDetail:
        "Mas daghang last hit sa 10:00 kaysa sa ilang labing maayong mag-farm; kasagarang gilay-on {gap}",
      vsOpponentFew: "Kinahanglan og {min} ka dula nga adunay kontra sa lane ({n} pa karon)",
      lanes: "Resulta sa lane",
      lanesValue: "{won}W {even}E {lost}L",
      lanesDetail: "Base sa gold sa 10:00 batok sa imong lane; lane efficiency {pct}%",
      lanesDetailPlain: "Base sa gold sa 10:00 batok sa imong lane",
      trend: "Katapusang 10 ka dula",
      trendDetail: "Last hit sa 10:00; {earlier} sa {games} sa wala pa niini",
      trendFew: "Kinahanglan og {need} ka parsed nga dula ({n} pa karon)",
    },
    roles: {
      title: "Matag lane role",
      description: "Kasagarang last hit ug gold sa 10:00 sa matag role (wala giapil ang jungle).",
      row: "{lastHits} last hit · {gold} gold",
      few: "kinahanglan og {min} ka dula",
      safe: "Safe lane",
      mid: "Mid",
      off: "Off lane",
    },
    chart: {
      title: "Matag dula",
      description:
        "Last hit sa 10:00 sa imong katapusang {n} ka dula, ang pinakadaan sa wala. Ang puti nga linya mao ang imong kontra sa lane nga labing daghang na-farm.",
      you: "Imong last hit",
      opponent: "Labing maayong kontra sa lane",
      bar: "{date}, {hero}: {lastHits} last hit sa 10:00",
      vs: "kontra sa lane {opp}",
      noOpponent: "walay kontra sa lane",
    },
    footnote:
      "Gibasa gikan sa mga numero matag minuto sa imong parsed nga replay; walay gitag-an. Ang imong kontra sa lane mao ang kaaway sa imong lane nga labing daghang last hit sa 10:00; walay ingon niini sa mga dula nga nag-roam o nag-jungle ka.",
  },
  splits: {
    metaTitle: "Imong splits",
    link: "Imong splits",
    kicker: "Imong heroes",
    title: "Imong splits",
    description:
      "Ang imong record sumala sa patch, posisyon, oras sa adlaw, gitas-on sa dula, unsa ang nahitabo sa imong lane ug kinsa imong kauban sa lane, matag usa batok sa imong overall win rate.",
    lockedTitle: "Feature sa Plus",
    locked:
      "Gibahin sa Plus ang tibuok nimong imported history sumala sa patch, posisyon, oras sa adlaw, gitas-on sa dula, resulta sa lane, mga kauban ug kontra sa lane, ug bulawan sa 20 minutos (apil ang imong throw ug comeback) aron makita nimo asa ka modaog ug asa dili. Libre gihapon ang imong heroes, lanes ug matchups.",
    lockedLink: "Tan-awa ang Plus",
    overall: "Overall: {rate} sa {games}.",
    overallNone: "Wala pay imported nga dula. I-sync ang imong matches gikan sa dashboard.",
    noGames: "Wala pay dula diri.",
    none: "walay dula",
    needsParsed:
      "Wala pay parsed replay sa imong mga na-store nga dula. Pila ka dula kada adlaw ang mapun-an sa lane data.",
    above: "{pts} pts mas taas sa imong average",
    below: "{pts} pts mas ubos sa imong average",
    patches: {
      title: "Sumala sa patch",
      row: "Patch {patch}",
      older: "{games} sa mas karaan nga patch, wala gipakita",
      unassigned: "{games} nga wala mahibaw-i ang patch",
    },
    positions: {
      title: "Sumala sa posisyon",
      note: "Gikan sa {games} nga adunay parsed replay; {unplaced} ang dili mabutang (core sa jungle, o wala mailhi nga hero).",
    },
    dayParts: {
      title: "Sumala sa oras sa adlaw",
      morning: "Buntag (6am–12pm)",
      afternoon: "Hapon (12–6pm)",
      evening: "Gabii (6pm–12am)",
      night: "Kaadlawon (12–6am)",
      note: "Kanus-a nagsugod ang matag dula, sa imong time zone.",
    },
    lengths: {
      title: "Sumala sa gitas-on sa dula",
      short: "Ubos sa {to} minutos",
      normal: "{from}–{to} minutos",
      long: "{from}–{to} minutos",
      very_long: "{from} minutos o labaw pa",
    },
    laneOutcomes: {
      title: "Human sa imong lane",
      won: "Nidaog ka sa lane",
      even: "Patas ang lane",
      lost: "Napildi ka sa lane",
      note: "Gibasa ang lanes sumala sa gold sa 10 minutos (10% nga kalainan) sa {games} nga adunay parsed replay. Walay resulta sa lane ang jungle ug roaming.",
    },
    leads: {
      title: "Sumala sa bulawan sa 20 minutos",
      ahead: "Abante ang imong team og {gold}+",
      close: "Dili molapas og {gold} ang gilay-on",
      behind: "Luyo ang imong team og {gold}+",
      throws: "Throw: napildi sa {lost} sa {games} nga nag-abante ang imong team og {gold}+.",
      comebacks: "Comeback: nadaog sa {won} sa {games} nga nabilin ang imong team og {gold}+.",
      note: "Net worth sa team gikan sa {games} nga adunay parsed nga replay ({at20} ang miabot og 20 minutos).",
    },
    partners: {
      title: "Mga lane partner",
      record: "{wins}–{losses}",
      noneRead:
        "Wala pay na-store nga lane partner. Mapun-an kini samtang gibasa ang imong parsed games, pila kada adlaw.",
      noneListed: "Wala pay hero nga nakauban nimo sa lane sa {min} o labaw pa nga dula.",
      note: "Mga kauban sa imong lane sa 10 minutos, gikan sa {games}; gilista human sa {min} ka dula nga magkauban. Wala giapil ang solo lane ug roam.",
    },
    opponents: {
      title: "Mga kontra sa lane",
      lanes: "Lane: {won} daog, {even} patas, {lost} pildi",
      record: "dula {wins}–{losses}",
      noneRead:
        "Wala pay natipigan nga kontra sa lane. Mapuno kini samtang gibasa ang imong mga parsed nga dula, pipila kada adlaw.",
      noneListed:
        "Wala pay kontra nga hero nga nakaatubang nimo sa lane sa {min} o labaw pa nga dula.",
      note: "Mga kontra nga hero sa imong lane, gikan sa {games}; gilista human sa {min} ka lane batok kanila. Ang bar mao ang bahin sa mga lane nga imong nadaog (bulawan sa 10 minuto). Dili apil ang roam.",
    },
    footnote:
      "Giihap gikan sa imong imported games lang. Gimarkahan ang gagmay nga sample; kinahanglan og labing menos 10 ka dula ug 5 puntos aron markahan ang kalainan sa imong average.",
  },
  own: {
    metaTitle: "Matchups",
    kicker: "Matchups",
    title: "Kinsa ang nakapildi nimo",
    description:
      "Ang imong record batok ug kauban ang matag hero, giihap gikan sa mga lineup sa imong kaugalingong na-import nga mga duwa.",
    link: "Kinsa ang nakapildi nimo",
    linkHero: "Matchups gikan sa imong mga duwa gamit si {name}",
    back: "Balik sa imong mga hero",
    last90: "Katapusang 90 ka adlaw",
    progressRunning:
      "Gibasa pa ang mga lineup sa imong mas karaang mga duwa: adunay matchups para sa {done} sa {total} sa pagkakaron. Magpadayon kini matag sync sa imong mga match ug sa adlaw-adlaw nga update.",
    progressMissing: "Walay lineup sa OpenDota ang {games} mao nga wala giapil.",
    sample: "Giihap gikan sa {done} sa imong {games} niini nga view nga adunay duha ka lineup.",
    baseline: "Imong win rate niini: {rate}.",
    noGamesTitle: "Wala pay duwa nga adunay lineup dinhi",
    noGames: "Wala pay lineup ang bisan unsa sa imong mga duwa niini nga view.",
    noGamesFiltered: "Sulayi ang mas taas nga panahon o tanang duwa.",
    opponents: "Imong mga kaaway",
    toughest: "Pinakalisod nga kaaway",
    toughestNote:
      "Mga kaaway nga hero nga imong gidaog sa ubos sa katunga sa imong mga duwa batok kanila.",
    easiest: "Pinakasayon nga kaaway",
    easiestNote:
      "Mga kaaway nga hero nga imong gidaog sa katunga o labaw pa sa imong mga duwa batok kanila.",
    bestAllies: "Mga kauban nga modaog ka",
    worstAllies: "Mga kauban nga mapildi ka",
    allies: "Kauban ang imong mga kauban",
    alliesNote: "Mga hero sa imong team (dili imo) ug ang imong record kauban sila.",
    emptyToughest: "Walay kaaway nga hero nga adunay {min}+ ka duwa diin mas kanunay kang mapildi.",
    emptyEasiest:
      "Walay kaaway nga hero nga adunay {min}+ ka duwa diin modaog ka sa katunga o labaw pa.",
    emptyBestAllies:
      "Walay kauban nga hero nga adunay {min}+ ka duwa diin modaog ka sa katunga o labaw pa.",
    emptyWorstAllies:
      "Walay kauban nga hero nga adunay {min}+ ka duwa diin mas kanunay kang mapildi.",
    record: "{wins}–{losses}",
    rowLabel: "{name}: {wins}, {losses} ({rate}) sa {games}",
    playedInto: "Imong gidula",
    playedIntoItem: "{name} {wins}–{losses}",
    footer:
      "Wala giapil ang mga hero nga imong naatubang og kulang sa {min} ka duwa ({enemies}, {allies}). Gibahin ang mga lista sa 50% ug gihan-ay nga adunay bira padulong sa 50%, aron dili manguna ang pipila ka swerte nga duwa.",
  },
  items: {
    kicker: "Items",
    title: "Imong kanunay paliton nga mga item",
    footer:
      "Gikan sa {withData} nga adunay purchase data (parsed replays) sa imong katapusang {sample} gamit si {hero}. Wala giapil ang consumables, recipes ug barato nga components.",
    noNames: "Dili available ang mga ngalan sa item karon, mao nga dili namo malista ang items.",
    notEnough:
      "{games} ra gamit si {hero} ang adunay purchase data. Mogawas ang item stats kung adunay parsed replay ang labing menos {min} sa imong mga duwa.",
    none: "Walay talagsaong item sa imong mga duwa nga adunay purchase data.",
    listLabel: "Kanunay paliton nga mga item",
    ofGames: "sa mga duwa · {games} sa {total}",
  },
  buildCheck: {
    kicker: "Plus",
    title: "Build check batok sa high-rank",
    description:
      "Imong kasagarang item timings sa {hero} ({yours} ang nasusi niini nga role) batok sa Legend–Immortal pubs sa {pos} sa miaging semana ({theirs}).",
    footer:
      "Median: imong unang palit sa mga duwa nga gipalit nimo kini (gidaghanon sa duwa sa bracket) ug ang minuto nga nahimo na ang katunga sa mga palit sa high-rank. Apil lang ang mga item nga gipalit sa labing menos 1 sa 10 niadtong mga duwa. Ang timing nagdepende sa dagan sa duwa, busa timaan lang ang gilay-on, dili lagda.",
    pos: "Pos {n}",
    suggestion:
      "Usa ka sulayan: imong {item} {gap} nga mas ulahi kaysa sa {pos} sa Legend–Immortal pubs ({yours} batok sa {theirs}). Tan-awa kung unsa ang nagpahinay: farm sa unang 10 minuto, o mga item nga gipalit una niini.",
    onPace:
      "Imong core timings sulod sa 2 minuto sa mga Legend–Immortal {pos} player. Walay klarong kinahanglan ayohon.",
    tableLabel: "Imong item timings batok sa mga high-rank player",
    you: "Ikaw",
    them: "Legend–Immortal",
    gap: "Gilay-on",
    noItems:
      "Wala pa sa imong mga item dinhi ang kanunay paliton sa high-rank games aron ikumpara.",
    notEnough:
      "Kinahanglan sa build check ang {min} ka nasusi nga duwa sa usa ka role sa {hero}; {games} pa lang ang anaa nimo.",
    noRole:
      "Wala pay role nga ikumpara: walay lane role ang imong nasusi nga mga duwa sa {hero}, o dili kanunay duwaon ang {hero} didto sa high-rank pubs.",
    locked:
      "Sa Plus, ikumpara ang imong item timings sa {hero} sa mga Legend–Immortal player sa imong posisyon, uban ang usa ka butang nga sulayan.",
    seePlus: "Tan-awa ang Plus",
  },
  coaching: {
    kicker: "Coaching",
    worksTitle: "Unsa ang epektibo para nimo",
    worksDescription:
      "Imong win rate sa mga duwa nga gipalit nimo ang matag item batok sa mga duwa nga wala, gikan sa {games} nga adunay purchase data kang {hero}.",
    worksFooter:
      "Kalambigitan kini sa imong mga duwa, dili hinungdan: ang item nga gipalit sa mas taas nga duwa o sa mga duwa nga nagdaog na mahimong morag mas maayo o mas daotan kaysa sa tinuod. Ang item nanginahanglan og labing menos {min} ka duwa nga gipalit ug {min} nga wala.",
    worksNotEnough:
      "Kulang pa ang mga duwa: {games} ang adunay purchase data, ug ang item nanginahanglan og labing menos {min} ka duwa nga gipalit ug {min} nga wala aron maikumpara.",
    worksListLabel: "Win rate nga adunay ug walay matag item",
    bought: "Gipalit: {rate} · {games}",
    skipped: "Wala gipalit: {rate} · {games}",
    points: "{pts} pts",
    timingsTitle: "Imong timings ug lanes",
    analysed: "{analysed} sa imong {parsed} nga adunay parsed replay kang {hero} ang nasusi na.",
    pacePlus: "Sa Plus, hangtod {plus} pa ang masusi matag adlaw.",
    paceFree: "{free} pa ang masusi matag adlaw; sa Plus, hangtod {plus}.",
    timingsNotEnough:
      "Makita ang item timings ug lane results kung nasusi na ang {min} sa imong parsed nga duwa kang {hero}. Pipila pa ang basahon matag adlaw.",
    timingsFooter:
      "Median nga oras sa unang palit (ihap sa duwa sa parentesis; — kung ubos sa 3). Ang lane results nagkumpara sa gold sa imong lane sa 10 minutos sa mga kaatbang sa lane (10% pataas o paubos). Kalambigitan, dili hinungdan.",
    timingsLabel: "Item timings sa daog ug pildi",
    item: "Item",
    inWins: "Sa daog",
    inLosses: "Sa pildi",
    lanesLabel: "Lane results sumala sa role",
    laneGames: "{games} · {wins} daog",
    laneResults: "lane {won} daog, {even} patas, {lost} pildi",
    efficiency: "lane efficiency {pct}%",
    noLaneRole: "{games} nga walay lane role.",
    roles: { safe: "Safe lane", mid: "Mid", off: "Off lane", jungle: "Jungle" },
  },
  build: {
    kicker: "Items",
    title: "Imong build batok sa mga pro",
    description:
      "Ang mga item nga kanunay paliton sa mga pro kang {hero}, sumala sa rank, ug unsa ka kanunay nimo kini paliton (sa {games} sa imong mga duwa nga adunay purchase data).",
    footer:
      "Ang OpenDota naghatag og ihap sa pro purchases nga walay ihap sa duwa, mao nga rank ang gipakita para sa mga pro, dili porsyento.",
    proRankMid: "#{rank} nga mid game item sa mga pro",
    proRankLate: "#{rank} nga late game item sa mga pro",
    you: "Ikaw: {pct}%",
    rarely: "talagsa ra",
  },
  progress: {
    kicker: "Pag-uswag",
    title: "Nag-uswag ba ka gamit si {hero}?",
    description:
      "Imong katapusang {half} ka duwa batok sa {half} sa wala pa niini (gikan sa imong {games} pinakabag-o gamit si {hero}). Ang mga linya kay 5-game rolling average.",
    footer:
      "Ang per-minute stats mausab depende sa role ug gitas-on sa duwa, mao nga ang kausaban mahimong gikan sa pagdula og laing position.",
    points: "{v} pts",
    stats: {
      gpm: "Gold matag minuto",
      xpm: "XP matag minuto",
      lhpm: "Last hits matag minuto",
      kda: "KDA ratio",
      winRate: "Win rate",
    },
  },
  lanes: {
    kicker: "Lanes ug roles",
    title: "Asa ka nagdula",
    sampleLast: "Imong katapusang {games} sa milabay nga {days} ka adlaw",
    samplePlaced: "{n} ang nabutang sa usa ka position",
    sampleNoLane: "{games} nga walay lane data",
    sampleUnplaced: "{games} nga dili mabasa ang position",
    sampleSource:
      "Ang mga position gikan sa lane data sa OpenDota (parsed replays) ug sa roles sa hero.",
    noPublicGames: "Walay public nga duwa sa milabay nga {days} ka adlaw.",
    noLaneData:
      "Wala pay lane data ang imong bag-ong mga duwa. Ang OpenDota nahibalo ra sa lanes para sa parsed replays.",
    listLabel: "Mga position",
    placedShare: "{pct}% sa nabutang nga mga duwa",
    noGames: "Walay duwa",
    heroesAs: "Mga hero isip {pos}",
    faded: "Luspad ang win rate nga kulang sa {n} ka duwa: kulang pa aron mahibal-an.",
  },
  detail: {
    notFoundTitle: "Wala makit-an ang hero",
    title: "Ikaw gamit si {name}",
    loading: "Gi-load ang hero",
    back: "Tanang hero",
    noGamesTitle: "Wala pa kay duwa gamit si {name}",
    noGamesBody:
      "Wala sa imong na-import nga mga match ang gamit si {name}. Pagdula og pipila ug mogawas sila diri.",
    loadingPublic: "Gi-load ang public win rate",
    loadingProgress: "Gi-load ang imong pag-uswag",
    loadingItems: "Gi-load ang items",
    loadingMatchups: "Gi-load ang matchups",
    recordLabel: "Imong record",
    winRate: "Win rate",
    games: "Mga duwa",
    lastPlayed: "Katapusang gidula {ago}",
    kda: "KDA ratio",
    averages: "Avg {kills} kills · {deaths} deaths · {assists} assists",
    noFarm: "Wala pay farm data para niining hero",
    farmUnavailable: "Dili available karon",
    farmDetail: "Average sa imong katapusang {games} gamit kining hero",
    matchHistory: "Match history",
    recentOn: "Bag-ong mga match gamit si {name}",
    viewAll: "Tan-awa ang tanang {matches}",
  },
  notFound: {
    title: "Wala makit-an ang hero",
    body: "Walay Dota hero nga adunay ingon ana nga ID. Pagpili na lang og usa sa imong mga hero.",
    back: "Balik sa imong mga hero",
  },
};
