import type { MessageTree } from "../../translate";
import type { heroes as en } from "../en/heroes";

export const heroes: MessageTree<typeof en> = {
  compare: {
    metaTitle: "Paano ka ikumpara",
    link: "Paano ka ikumpara",
    back: "Mga hero mo",
    kicker: "Mga hero mo",
    title: "Paano ka ikumpara",
    description:
      "Ang mga laro mo sa bawat hero laban sa mga player na kapareho mo ng rank sa parehong hero, sa parehong haba ng laro: kasing-farm, kasing-laban at kasing-buhay ka ba nila?",
    against: "Ikumpara sa",
    yourRank: "Rank mo",
    rankAbove: "Ang rank na mas mataas",
    topBracket:
      "Nasa pinakamataas na bracket ka (Divine–Immortal), kaya walang mas mataas na rank na mapaghahambingan: pinagsasama ng STRATZ ang Divine at Immortal.",
    summary: "Ang pinakamalaking kulang mo at ang pinakamalakas mo",
    teaser: {
      kicker: "Laban sa rank mo",
      title: "Kumusta ka kumpara sa {rank}",
      link: "Tingnan ang paghahambing sa bawat hero",
    },
    workOn: "Pagbutihin",
    strength: "Lamang mo",
    gap: {
      lastHits: {
        better: "{hero}: mas marami ng {pct}% ang last hits mo kaysa sa mga {rank} player",
        worse: "{hero}: mas kaunti ng {pct}% ang last hits mo kaysa sa mga {rank} player",
      },
      fights: {
        better: "{hero}: mas marami ng {pct}% ang kills + assists mo kaysa sa mga {rank} player",
        worse: "{hero}: mas kaunti ng {pct}% ang kills + assists mo kaysa sa mga {rank} player",
      },
      deaths: {
        better: "{hero}: mas kaunti ng {pct}% ang deaths mo kaysa sa mga {rank} player",
        worse: "{hero}: mas marami ng {pct}% ang deaths mo kaysa sa mga {rank} player",
      },
    },
    numbers: "Ikaw {yours} · sila {theirs} (kada laro, parehong haba)",
    heroesTitle: "Laban sa mga {rank} player",
    games: { one: "1 laro", other: "{n} laro" },
    stats: { lastHits: "Last hits", fights: "Kills + assists", deaths: "Deaths" },
    brackets: {
      HERALD_GUARDIAN: "Herald–Guardian",
      CRUSADER_ARCHON: "Crusader–Archon",
      LEGEND_ANCIENT: "Legend–Ancient",
      DIVINE_IMMORTAL: "Divine–Immortal",
    },
    locked: {
      one: "Sa Plus, 1 pang hero mo ang makukumpara.",
      other: "Sa Plus, {n} pang hero mo ang makukumpara.",
    },
    seePlus: "Tingnan ang Plus",
    method:
      "Ang mga public game mo sa huling {days} araw (15 minuto o higit pa; mga hero na may 5+ laro), laban sa average ng huling buong linggo ng mga laro sa rank na iyon sa STRATZ, kinuha sa haba ng bawat laro mo. Kasama sa average ng rank ang mga talo nila, kaya ang player na madalas manalo ay mas mataas sa kills at assists.",
    fromImported:
      "Hindi sumasagot ang OpenDota ngayon, kaya ang mga larong na-import na sa Dota Den ang ginamit. Walang last hits ang mga iyon, kaya kills + assists at deaths lang ang pinaghambing.",
    status: {
      unranked:
        "Kailangan ng rank medal mo para makapagkumpara: laruin ang calibration games mo (o ipakita nang public ang rank mo sa Dota), tapos bumalik.",
      unavailable:
        "Hindi available ngayon ang mga average ng rank. Subukan ulit pagkalipas ng ilang minuto.",
      no_games:
        "Hindi ma-load ang mga laro mo: hindi sumasagot ang OpenDota ngayon. Subukan ulit sa ilang minuto.",
      too_few:
        "Maglaro ng hindi bababa sa 5 laro (15 minuto o higit pa) sa isang hero sa huling 60 araw para makumpara ito.",
    },
  },
  title: "Mga hero",
  counts: {
    kills: { one: "1 patay", other: "{n} patay" },
    games: { one: "1 laro", other: "{n} laro" },
    heroes: { one: "1 hero", other: "{n} hero" },
    matches: { one: "1 match", other: "{n} match" },
    importedGames: { one: "1 na-import na laro", other: "{n} na-import na laro" },
    olderGames: { one: "1 mas lumang laro", other: "{n} mas lumang laro" },
    enemyHeroes: { one: "1 kalabang hero", other: "{n} kalabang hero" },
    alliedHeroes: { one: "1 kakamping hero", other: "{n} kakamping hero" },
    wins: { one: "1 panalo", other: "{n} panalo" },
    losses: { one: "1 talo", other: "{n} talo" },
  },
  tooFewToJudge: "kulang pa para masabi",
  unavailable: {
    laneData: {
      busy: "Maraming request ang OpenDota ngayon, kaya hindi ma-load ang lane data. Subukan ulit pagkalipas ng isang minuto.",
      down: "Hindi available ang lane data ngayon. Subukan ulit mamaya.",
    },
    publicHeroStats: {
      busy: "Maraming request ang OpenDota ngayon, kaya hindi ma-load ang public hero stats. Subukan ulit pagkalipas ng isang minuto.",
      down: "Hindi available ang public hero stats ngayon. Subukan ulit mamaya.",
    },
    itemData: {
      busy: "Maraming request ang OpenDota ngayon, kaya hindi ma-load ang item data. Subukan ulit pagkalipas ng isang minuto.",
      down: "Hindi available ang item data ngayon. Subukan ulit mamaya.",
    },
    matchups: {
      busy: "Maraming request ang OpenDota ngayon, kaya hindi ma-load ang matchups. Subukan ulit pagkalipas ng isang minuto.",
      down: "Hindi available ang matchups ngayon. Subukan ulit mamaya.",
    },
  },
  index: {
    kicker: "Mga hero",
    title: "Mga hero mo",
    description:
      "{heroes} sa {games} mo. Buksan ang isang hero para makita ang record, trend, matchups at items mo rito.",
    descriptionEmpty:
      "Lalabas dito ang mga hero na nilalaro mo kapag na-import na ang mga match mo.",
    emptyTitle: "Wala pang hero",
    emptyBody:
      "Lalabas dito ang mga hero na nilalaro mo kapag na-import na ang mga laro mo. Sinisimulan ng overview mo ang import at doon mo makikita kung kumusta na ito.",
    emptyLink: "Pumunta sa overview",
    loading: "Nilo-load ang mga hero",
    loadingSuggestions: "Nilo-load ang mga mungkahing hero",
    loadingLanes: "Nilo-load kung saan ka naglalaro",
    error: "May nangyaring mali sa pag-load ng mga hero mo",
    tools: {
      title: "Suriin ang laro mo",
      plus: "Plus",
      compare: "Magkakatabi ang mga hero mo: win rate, KDA at porma",
      matchups: "Mga hero na madalas tumalo sa iyo, at ang mga natatalo mo",
      splits: "Ang record mo kada patch, posisyon, oras ng araw, haba ng laro at iba pa",
      laning: "Last hits, denies at gold sa 10:00 laban sa kalaban mo sa lane",
      items: "Ano ang binubuo mo, kailan mo natatapos, at ang record mo rito",
      benchmarks: "Ang gold, XP, last hits at damage mo laban sa iba sa parehong hero",
      wards: "Saan ka naglalagay ng ward, gaano katagal ito, at ang mga rune na kinukuha mo",
      deaths: "Kailan, saan at kanino ka namamatay",
    },
  },
  grid: {
    label: "Mga hero na nalaro mo na",
    cardLabel: "{name}: {games}, {rate} win rate",
  },
  banner: {
    label: "Hero",
    kicker: "Hero mo",
    detailsUnavailable: "Hindi available ang detalye ng hero",
    allMatches: "Lahat ng {matches} gamit si {name}",
    proGuide: "Pro guide para kay {name}",
  },
  trend: {
    kicker: "Sa paglipas ng panahon",
    title: "Trend ng win rate",
    byPatch: "Ang win rate mo gamit si {hero}, hinati ayon sa patch.",
    byMonth:
      "Ang win rate mo gamit si {hero}, hinati ayon sa buwan. Hinahati lang namin ayon sa patch kapag sakop ng mga laro mo ang hindi bababa sa dalawang patch at alam ang patch ng karamihan sa kanila.",
    faded: "Ang malalabong bar ay may wala pang {n} laro: kulang pa para masabi. ",
    noPatch: "Hindi isinama ang {games} na walang kilalang patch. ",
    older: "Hindi ipinapakita ang {games}.",
    empty: "Wala pang laro na maipapakita.",
    byPatchLabel: "Ayon sa patch",
    byMonthLabel: "Ayon sa buwan",
    barTitle: "{label}: {rate} sa {games}",
  },
  highRank: {
    kicker: "Public na laro",
    title: "High-rank win rate",
    footer: "Pinagsama ang Ancient, Divine at Immortal sa public high-rank games (OpenDota).",
    over: "sa {games} public high-rank na laro gamit si {hero}",
    tooFew: "May {games} ka gamit si {hero}: kulang pa para maikumpara (kailangan ng {min}+).",
    above: "Mas mataas ka nang {delta} points diyan.",
    below: "Mas mababa ka nang {delta} points diyan.",
    none: "Walang public high-rank na laro gamit si {name} na maikukumpara.",
  },
  matchups: {
    kicker: "Matchups",
    title: "Sino ang tinatalo mo at sino ang tumatalo sa iyo gamit si {hero}",
    footer:
      "Mula sa {games} mo gamit si {hero} sa OpenDota. Hindi isinama ang mga hero na nakaharap mo nang wala pang {min} laro ({enemies}, {allies}).",
    beat: "Tinatalo mo",
    loseTo: "Tumatalo sa iyo",
    winWith: "Panalo ka kasama",
    emptyBeat:
      "Walang kalabang hero na may {min}+ laro kung saan panalo ka sa kalahati o higit pa.",
    emptyLoseTo: "Walang kalabang hero na may {min}+ laro kung saan mas madalas kang talo.",
    emptyWinWith:
      "Walang kakamping hero na may {min}+ laro kung saan panalo ka sa kalahati o higit pa.",
  },
  wards: {
    metaTitle: "Mga ward at rune mo",
    link: "Mga ward at rune mo",
    kicker: "Mga hero mo",
    title: "Mga ward at rune mo",
    description:
      "Saan at kailan ka nagwa-ward, at gaano katagal tumatagal ang mga observer mo, mula sa mga pinakabago mong parsed na laro.",
    heroLabel: "Hero",
    none: "Wala pang parsed na laro na may ward data. Ilan kada araw ang nababasa pagkatapos ma-parse (Plus: hanggang 100 kada araw); buksan ang isang laro at pindutin ang “Get detailed stats” para ma-parse ang replay nito.",
    gamesRead:
      "Mula sa {games}: ang mga pinakabago mong parsed na laro na may ward data, {warded} na may kahit isang ward.",
    tiles: {
      label: "Mga gawi mo sa ward",
      observers: "Observer kada laro",
      observersDetail: "{n} ang nailagay",
      sentries: "Sentry kada laro",
      sentriesDetail: "{n} ang nailagay",
      life: "Buhay ng observer",
      lifeDetail: "Karaniwang tagal, sa {n} na alam ang pagtatapos (buong buhay 6:00)",
      lifeFew: "Kailangan ng {min} observer na alam ang pagtatapos ({n} pa lang)",
      destroyed: "Nasirang observer",
      destroyedDetail: "Natanggal bago maubos ang 6:00",
      first: "Unang observer",
      firstDetail: "Karaniwang oras ng una mong observer",
      firstNone: "Wala pang observer",
    },
    map: {
      title: "Mapa ng mga ward mo",
      description:
        "Lahat ng ward na nilagay mo sa mga larong ito, sa kasalukuyang mapa. Ginto: observer; asul: sentry. Malabo: nasira sa loob ng isang minuto.",
      kind: "Mga ward",
      kinds: { all: "Lahat ng ward", observer: "Observer", sentry: "Sentry" },
      side: "Panig",
      sides: { all: "Parehong panig", radiant: "Bilang Radiant", dire: "Bilang Dire" },
      window: "Oras",
      label: "{n} ward sa mapa",
      ward: "{kind} sa {time}",
      lasted: ", tumagal {time}",
      empty: "Walang ward sa filter na ito.",
    },
    runes: {
      title: "Mga rune mo",
      description:
        "Mga rune na kinuha mo sa {n} sa mga larong ito (hindi kasama ang mga larong nabasa bago itinago ang rune).",
      none: "Wala pang rune data. Binabasa ulit ang mga parsed mong laro para sa rune, ilan kada araw (Plus: hanggang 100 kada araw), kaya mapupuno ito sa mga susunod na araw.",
      tiles: {
        bounty: "Bounty rune kada laro",
        bountyDetail: "Ginto para sa iyo at sa team mo",
        horn: "Bounty sa simula",
        hornDetail: "Mga larong kumuha ka ng bounty sa unang minuto",
        few: "Kailangan ng {min} laro na may rune data ({n} pa lang)",
        power: "Power rune kada laro",
        powerDetail: "{n} kada laro bago mag-10:00",
        wisdom: "Wisdom rune kada laro",
        wisdomDetail: "Experience shrine, mula 7:00",
        water: "Water rune kada laro",
        waterDetail: "Ang mga river rune sa 2:00 at 4:00",
      },
      byKind: "Mga power rune na kinuha mo",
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
      "Binasa mula sa ward logs ng mga parsed mong replay; walang hinula. Ang ward na walang naitalang pagtatapos (nakatayo pa nang matapos ang laro) ay binibilang sa paglalagay pero hindi sa buhay o pagkasira.",
  },
  deaths: {
    metaTitle: "Mga pagkamatay mo",
    link: "Mga pagkamatay mo",
    kicker: "Mga hero mo",
    title: "Mga pagkamatay mo",
    description:
      "Kailan ka namamatay sa laro at aling mga hero ang pumapatay sa iyo, mula sa mga pinakabago mong parsed na laro.",
    none: "Wala pang parsed na laro na may kill log. Ilang parsed na laro ang binabasa bawat araw (Plus: hanggang 100 bawat araw), kaya mapupuno ito sa mga susunod na araw; buksan ang isang laban at pindutin ang “Get detailed stats” para ma-parse ang replay nito.",
    gamesRead: "Mula sa {games}: ang mga pinakabago mong parsed na laro na may kill log.",
    tiles: {
      label: "Buod ng mga pagkamatay mo",
      perGame: "Pagkamatay bawat laro",
      splitDetail: "{wins} sa mga panalo, {losses} sa mga talo",
      splitFew: "Kailangan ng {min} panalo at {min} talo ({wins} panalo, {losses} talo sa ngayon)",
      laning: "Pagkamatay bago ang 10:00",
      laningDetail:
        "Bawat laro; walang hero na nakapatay sa iyo bago ang 10:00 sa {share} ng mga laro",
      few: "Kailangan ng {min} laro ({n} sa ngayon)",
      first: "Unang pagkamatay",
      firstDetail: "Karaniwang oras na una kang napapatay ng hero",
      heroShare: "Pinatay ng hero",
      heroShareDetail: "Ang iba: creep, tower, neutral, Roshan at deny",
    },
    phases: {
      title: "Kailan ka namamatay",
      description:
        "Pagkamatay sa hero bawat 10 minutong nilaro sa bawat bahagi ng laro (ang oras lang na talagang nilaro ang binibilang).",
      laning: "0–10 min",
      early: "10–20 min",
      mid: "20–30 min",
      late: "30+ min",
    },
    killers: {
      title: "Sino ang madalas pumatay sa iyo",
      description: "Mga kalabang hero na pinakamaraming beses kang napatay sa mga larong ito.",
      none: "Walang hero na nakapatay sa iyo sa mga larong ito.",
      row: "{kills} sa {games}",
    },
    footnote:
      "Binasa mula sa mga kill log ng mga parsed mong replay; walang hinulaan. Ang patay ng summon o illusion ay binibilang sa hero nito kapag sinasabi ng replay, kung hindi ay sa iba.",
  },
  myItems: {
    metaTitle: "Ang mga item mo",
    link: "Ang mga item mo",
    kicker: "Mga hero mo",
    title: "Ang mga item mo",
    description:
      "Ang mga item na pinakamadalas mong natatapos sa lahat ng hero mo, kailan mo karaniwang natatapos, at ang record mo kapag mayroon at wala nito.",
    none: "Wala pang parsed na laro na may item timing. Ilang parsed na laro ang binabasa bawat araw (Plus: hanggang 100 bawat araw), kaya mapupuno ito sa mga susunod na araw; buksan ang isang laban at pindutin ang “Get detailed stats” para ma-parse ang replay nito.",
    gamesRead: "Mula sa {games}: ang mga pinakabago mong parsed na laro.",
    tiles: {
      label: "Buod ng mga item mo",
      first: "Unang item",
      firstDetail:
        "Ang karaniwan mong unang natapos na item, sa {games}; karaniwang tapos sa {time}",
      firstTime: "Tapos ang unang item",
      firstTimeDetail: "Karaniwang oras na tapos ang una mong item, anuman ito",
      perGame: "Item bawat laro",
      perGameDetail: "Mga natapos na item (walang consumable o parts)",
      few: "Kailangan ng {min} laro ({n} sa ngayon)",
    },
    list: {
      title: "Ang binubuo mo",
      description:
        "Mga item na natapos sa {min}+ sa mga larong ito, pinakamadalas muna: kailan mo karaniwang natatapos at ang win rate mo kapag mayroon at wala nito.",
      label: "Ang mga pinakamadalas mong buuin na item",
      none: "Wala pang item na natapos sa {min} o higit pang laro rito.",
      row: "{games} · karaniwang tapos sa {time}",
      record: "Win rate kapag mayroon: {with} · kapag wala: {without}",
      withoutFew: "kulang ang larong wala nito",
      on: "Karaniwan sa",
    },
    footnote:
      "Binasa mula sa purchase log ng mga parsed mong replay. Ang mayroon at wala ay ugnayan lang sa mga laro mo (may mga hero na mas nananalo at iba ang binibili), hindi patunay na nagpapanalo ang item.",
  },
  myBench: {
    metaTitle: "Mga benchmark mo",
    link: "Mga benchmark mo",
    kicker: "Mga hero mo",
    title: "Mga benchmark mo",
    description:
      "Paano ikinukumpara ang gold, XP, last hits at damage mo sa mga laro ng ibang player sa parehong hero, mula sa mga pinakabago mong na-analyse na laro.",
    none: "Wala pang larong may benchmark. Binabasa ang mga ito kasama ng mga parsed game mo, ilan kada araw (Plus: hanggang 100 kada araw), kaya mapupuno ito sa mga susunod na araw; buksan ang isang match at gamitin ang “Get detailed stats” para ma-parse ang replay nito.",
    gamesRead: "Mula sa {games}: ang mga pinakabago mong na-analyse na laro.",
    strongest: "Pinakamalakas:",
    weakest: "Puwedeng pagbutihin:",
    stats: {
      title: "Sa lahat ng hero mo",
      description:
        "Ang karaniwan (median) mong percentile: ang bahagi ng mga laro sa parehong hero na nalampasan mo. Ang 50% ang gitna.",
      label: "Mga percentile mo",
      betterThan: "mas mahusay sa {pct}%",
      atRank: " · {pct}% sa rank mo",
      few: "Kailangan ng {min} laro ({n} pa lang)",
      trend: "Huling 10 laro: {recent}% · dati: {earlier}%",
      bar: "{stat}: mas mahusay sa {pct}% ng mga laro sa mga hero mo",
    },
    heroes: {
      title: "Kada hero",
      description:
        "Mga hero na may {min} o higit pang laro rito: ang median percentile mo sa bawat stat.",
      caption: "Ang median percentile mo kada hero",
      hero: "Hero",
      games: "Laro",
      gold: "Gold",
      xp: "XP",
      lastHits: "Last hits",
      damage: "Damage",
      none: "Wala pang hero na may {min} laro rito.",
    },
    footnote:
      "Galing sa OpenDota ang mga percentile, laban sa mga kamakailang pampublikong laro sa bawat hero (at sa rank ng match kapag mayroon). Nakadepende sa role at haba ng laro ang mga per-minute na numero: talagang mababa ang gold ng support.",
  },
  laning: {
    metaTitle: "Ang laning mo",
    link: "Ang laning mo",
    kicker: "Mga hero mo",
    title: "Ang laning mo",
    description:
      "Ang last hit, deny at gold mo sa 10:00 laban sa mga kalaban mo sa lane, mula sa mga pinakabago mong parsed na laro.",
    none: "Wala pang parsed na laro na may laning data. Ilang parsed na laro ang binabasa bawat araw (Plus: hanggang 100 bawat araw), kaya mapupuno ito sa mga susunod na araw; buksan ang isang laban at pindutin ang “Get detailed stats” para ma-parse ang replay nito.",
    gamesRead: "Mula sa {games}: ang mga pinakabago mong parsed na laro na umabot ng 10:00.",
    tiles: {
      label: "Buod ng laning mo",
      lastHits: "Last hit sa 10:00",
      lastHitsDetail: "{denies} deny · {gold} gold na nakuha (karaniwang laro)",
      few: "Kailangan ng {min} laro ({n} sa ngayon)",
      vsOpponent: "Lamang sa kalaban sa lane",
      vsOpponentDetail:
        "Mas maraming last hit sa 10:00 kaysa sa pinakamagaling nilang mag-farm; karaniwang agwat {gap}",
      vsOpponentFew: "Kailangan ng {min} laro na may kalaban sa lane ({n} sa ngayon)",
      lanes: "Resulta ng lane",
      lanesValue: "{won}W {even}E {lost}L",
      lanesDetail: "Batay sa gold sa 10:00 laban sa lane mo; lane efficiency {pct}%",
      lanesDetailPlain: "Batay sa gold sa 10:00 laban sa lane mo",
      trend: "Huling 10 laro",
      trendDetail: "Last hit sa 10:00; {earlier} sa {games} bago nito",
      trendFew: "Kailangan ng {need} parsed na laro ({n} sa ngayon)",
    },
    roles: {
      title: "Ayon sa lane role",
      description: "Karaniwang last hit at gold sa 10:00 sa bawat role (hindi kasama ang jungle).",
      row: "{lastHits} last hit · {gold} gold",
      few: "kailangan ng {min} laro",
      safe: "Safe lane",
      mid: "Mid",
      off: "Off lane",
    },
    chart: {
      title: "Bawat laro",
      description:
        "Last hit sa 10:00 sa huling {n} laro mo, pinakaluma sa kaliwa. Ang puting linya ay ang kalaban mo sa lane na pinakamaraming na-farm.",
      you: "Ang last hit mo",
      opponent: "Pinakamagaling na kalaban sa lane",
      bar: "{date}, {hero}: {lastHits} last hit sa 10:00",
      vs: "kalaban sa lane {opp}",
      noOpponent: "walang kalaban sa lane",
    },
    footnote:
      "Binasa mula sa mga bilang bawat minuto sa mga parsed mong replay; walang hinulaan. Ang kalaban mo sa lane ay ang kalaban sa lane mo na may pinakamaraming last hit sa 10:00; walang ganito sa mga larong nag-roam o nag-jungle ka.",
  },
  splits: {
    metaTitle: "Iyong splits",
    link: "Iyong splits",
    kicker: "Iyong heroes",
    title: "Iyong splits",
    description:
      "Ang record mo ayon sa patch, posisyon, oras ng araw, haba ng laro, kinalabasan ng lane mo at kung sino ang kasama mo sa lane, bawat isa laban sa overall win rate mo.",
    lockedTitle: "Feature ng Plus",
    locked:
      "Hinahati ng Plus ang buong imported history mo ayon sa patch, posisyon, oras ng araw, haba ng laro, resulta ng lane, mga kakampi at kalaban sa lane, at ginto sa 20 minuto (kasama ang throw at comeback mo) para makita mo kung saan ka nananalo at saan hindi. Libre pa rin ang heroes, lanes at matchups mo.",
    lockedLink: "Tingnan ang Plus",
    overall: "Overall: {rate} sa {games}.",
    overallNone: "Wala pang imported na laro. I-sync ang matches mo mula sa dashboard.",
    noGames: "Wala pang laro dito.",
    none: "walang laro",
    needsParsed:
      "Wala pang parsed replay sa mga naka-store mong laro. Ilang laro bawat araw ang napupunan ng lane data.",
    above: "{pts} pts mas mataas sa average mo",
    below: "{pts} pts mas mababa sa average mo",
    patches: {
      title: "Ayon sa patch",
      row: "Patch {patch}",
      older: "{games} sa mas lumang patch, hindi ipinapakita",
      unassigned: "{games} na hindi alam ang patch",
    },
    positions: {
      title: "Ayon sa posisyon",
      note: "Mula sa {games} na may parsed replay; {unplaced} ang hindi mailagay (core sa jungle, o hindi kilalang hero).",
    },
    dayParts: {
      title: "Ayon sa oras ng araw",
      morning: "Umaga (6am–12pm)",
      afternoon: "Hapon (12–6pm)",
      evening: "Gabi (6pm–12am)",
      night: "Hatinggabi (12–6am)",
      note: "Kung kailan nagsimula ang bawat laro, sa time zone mo.",
    },
    lengths: {
      title: "Ayon sa haba ng laro",
      short: "Wala pang {to} minuto",
      normal: "{from}–{to} minuto",
      long: "{from}–{to} minuto",
      very_long: "{from} minuto o higit pa",
    },
    laneOutcomes: {
      title: "Pagkatapos ng lane mo",
      won: "Nanalo ka sa lane",
      even: "Pantay ang lane",
      lost: "Natalo ka sa lane",
      note: "Binasa ang lanes ayon sa gold sa 10 minuto (10% na agwat) sa {games} na may parsed replay. Walang resulta ng lane ang jungle at roaming.",
    },
    leads: {
      title: "Ayon sa ginto sa 20 minuto",
      ahead: "Lamang ang team mo ng {gold}+",
      close: "Hindi lalampas ng {gold} ang agwat",
      behind: "Talo ang team mo ng {gold}+",
      throws: "Throw: natalo sa {lost} ng {games} na lumamang ang team mo ng {gold}+.",
      comebacks: "Comeback: nanalo sa {won} ng {games} na naiwan ang team mo ng {gold}+.",
      note: "Net worth ng team mula sa {games} na may parsed na replay ({at20} ang umabot ng 20 minuto).",
    },
    partners: {
      title: "Mga lane partner",
      record: "{wins}–{losses}",
      noneRead:
        "Wala pang naka-store na lane partner. Napupunan ito habang binabasa ang parsed games mo, ilan bawat araw.",
      noneListed: "Wala pang hero na nakasama mo sa lane sa {min} o higit pang laro.",
      note: "Mga kakampi sa lane mo sa 10 minuto, mula sa {games}; nakalista pagkatapos ng {min} larong magkasama. Hindi kasama ang solo lane at roam.",
    },
    opponents: {
      title: "Mga kalaban sa lane",
      lanes: "Lane: {won} panalo, {even} tabla, {lost} talo",
      record: "laro {wins}–{losses}",
      noneRead:
        "Wala pang nakatagong kalaban sa lane. Napupuno ito habang binabasa ang mga parsed mong laro, ilan kada araw.",
      noneListed: "Wala pang kalabang hero na nakaharap mo sa lane sa {min} o higit pang laro.",
      note: "Mga kalabang hero sa lane mo, mula sa {games}; nakalista pagkatapos ng {min} lane laban sa kanila. Ang bar ay ang bahagi ng mga lane na naipanalo mo (ginto sa 10 minuto). Hindi kasama ang roam.",
    },
    footnote:
      "Binilang mula sa imported games mo lang. Minarkahan ang maliliit na sample; kailangan ng hindi bababa sa 10 laro at 5 puntos para markahan ang agwat sa average mo.",
  },
  own: {
    metaTitle: "Matchups",
    kicker: "Matchups",
    title: "Sino ang tumatalo sa iyo",
    description:
      "Ang record mo laban at kasama ang bawat hero, binilang mula sa mga lineup ng sarili mong na-import na laro.",
    link: "Sino ang tumatalo sa iyo",
    linkHero: "Matchups mula sa mga laro mo gamit si {name}",
    back: "Bumalik sa mga hero mo",
    last90: "Huling 90 araw",
    progressRunning:
      "Binabasa pa ang mga lineup ng mas lumang laro mo: may matchups na para sa {done} sa {total} sa ngayon. Nagpapatuloy ito tuwing nagsi-sync ang mga match mo at sa araw-araw na update.",
    progressMissing: "Walang lineup sa OpenDota ang {games} kaya hindi isinama.",
    sample: "Binilang mula sa {done} sa {games} mo sa view na ito na may parehong lineup.",
    baseline: "Win rate mo sa mga ito: {rate}.",
    noGamesTitle: "Wala pang laro na may lineup dito",
    noGames: "Wala pang lineup ang alinman sa mga laro mo sa view na ito.",
    noGamesFiltered: "Subukan ang mas mahabang panahon o lahat ng laro.",
    opponents: "Mga kalaban mo",
    toughest: "Pinakamahirap na kalaban",
    toughestNote:
      "Mga kalabang hero na tinatalo mo sa wala pang kalahati ng mga laro mo laban sa kanila.",
    easiest: "Pinakamadaling kalaban",
    easiestNote:
      "Mga kalabang hero na tinatalo mo sa kalahati o higit pa ng mga laro mo laban sa kanila.",
    bestAllies: "Mga kakamping panalo ka",
    worstAllies: "Mga kakamping talo ka",
    allies: "Kasama ang mga kakampi mo",
    alliesNote: "Mga hero sa team mo (hindi ang sa iyo) at ang record mo kasama sila.",
    emptyToughest: "Walang kalabang hero na may {min}+ laro kung saan mas madalas kang talo.",
    emptyEasiest:
      "Walang kalabang hero na may {min}+ laro kung saan panalo ka sa kalahati o higit pa.",
    emptyBestAllies:
      "Walang kakamping hero na may {min}+ laro kung saan panalo ka sa kalahati o higit pa.",
    emptyWorstAllies: "Walang kakamping hero na may {min}+ laro kung saan mas madalas kang talo.",
    record: "{wins}–{losses}",
    rowLabel: "{name}: {wins}, {losses} ({rate}) sa {games}",
    playedInto: "Nilaro mo",
    playedIntoItem: "{name} {wins}–{losses}",
    footer:
      "Hindi isinama ang mga hero na nakaharap mo nang wala pang {min} laro ({enemies}, {allies}). Hinahati ang mga listahan sa 50% at inihahanay nang may hila papuntang 50%, kaya hindi mangunguna ang ilang suwerteng laro.",
  },
  items: {
    kicker: "Items",
    title: "Mga pinakamadalas mong bilhing item",
    footer:
      "Mula sa {withData} na may purchase data (parsed replays) sa huling {sample} mo gamit si {hero}. Hindi isinama ang consumables, recipes at murang components.",
    noNames:
      "Hindi available ang mga pangalan ng item ngayon, kaya hindi namin mailista ang items.",
    notEnough:
      "{games} lang gamit si {hero} ang may purchase data. Lalabas ang item stats kapag may parsed replay na ang hindi bababa sa {min} laro mo.",
    none: "Walang kapansin-pansing item sa mga laro mong may purchase data.",
    listLabel: "Mga pinakamadalas bilhing item",
    ofGames: "ng mga laro · {games} sa {total}",
  },
  buildCheck: {
    kicker: "Plus",
    title: "Build check laban sa high-rank",
    description:
      "Ang karaniwang item timings mo sa {hero} ({yours} ang nasuri sa role na ito) laban sa Legend–Immortal pubs sa {pos} noong nakaraang linggo ({theirs}).",
    footer:
      "Median: ang unang bili mo sa mga larong binili mo ito (bilang ng laro sa bracket) at ang minuto kung kailan nagawa ang kalahati ng mga bili ng high-rank. Kasama lang ang mga item na binili sa hindi bababa sa 1 sa 10 ng mga larong iyon. Nakadepende ang timing sa takbo ng laro, kaya pahiwatig lang ang agwat, hindi patakaran.",
    pos: "Pos {n}",
    suggestion:
      "Isang subukan: ang {item} mo ay {gap} na mas huli kaysa sa {pos} sa Legend–Immortal pubs ({yours} laban sa {theirs}). Tingnan kung ano ang nagpapabagal: farm sa unang 10 minuto, o mga item na binili bago ito.",
    onPace:
      "Ang core timings mo ay pasok sa 2 minuto ng mga Legend–Immortal {pos} player. Walang kapansin-pansing kailangang ayusin.",
    tableLabel: "Ang item timings mo laban sa mga high-rank player",
    you: "Ikaw",
    them: "Legend–Immortal",
    gap: "Agwat",
    noItems: "Wala pa sa mga item mo rito ang madalas bilhin sa high-rank games para maikumpara.",
    notEnough:
      "Kailangan ng build check ang {min} nasuring laro sa isang role sa {hero}; {games} pa lang ang mayroon ka.",
    noRole:
      "Wala pang role na maikukumpara: walang lane role ang mga nasuri mong laro sa {hero}, o hindi madalas laruin ang {hero} doon sa high-rank pubs.",
    locked:
      "Sa Plus, ikinukumpara ang item timings mo sa {hero} sa mga Legend–Immortal player sa posisyon mo, kasama ang isang bagay na susubukan.",
    seePlus: "Tingnan ang Plus",
  },
  coaching: {
    kicker: "Coaching",
    worksTitle: "Ano ang gumagana para sa iyo",
    worksDescription:
      "Ang win rate mo sa mga larong binili mo ang bawat item laban sa mga larong hindi, mula sa {games} na may purchase data kay {hero}.",
    worksFooter:
      "Ugnayan ito sa mga laro mo, hindi sanhi: ang item na binibili sa mas mahahabang laro o sa mga larong panalo na ay puwedeng magmukhang mas maganda o mas pangit kaysa sa totoo. Kailangan ng item ng hindi bababa sa {min} larong binili at {min} na hindi.",
    worksNotEnough:
      "Kulang pa ang mga laro: {games} ang may purchase data, at kailangan ng item ng hindi bababa sa {min} larong binili at {min} na hindi para maikumpara.",
    worksListLabel: "Win rate na may at walang bawat item",
    bought: "Binili: {rate} · {games}",
    skipped: "Hindi binili: {rate} · {games}",
    points: "{pts} pts",
    timingsTitle: "Ang timings at lanes mo",
    analysed: "{analysed} sa {parsed} mong may parsed replay kay {hero} ang nasuri na.",
    pacePlus: "Sa Plus, hanggang {plus} pa ang nasusuri bawat araw.",
    paceFree: "{free} pa ang nasusuri bawat araw; sa Plus, hanggang {plus}.",
    timingsNotEnough:
      "Lalabas ang item timings at lane results kapag nasuri na ang {min} sa mga parsed na laro mo kay {hero}. Ilan pa ang binabasa bawat araw.",
    timingsFooter:
      "Median na oras ng unang bili (bilang ng laro sa panaklong; — kung kulang sa 3). Kinukumpara ng lane results ang gold ng lane mo sa 10 minuto sa mga kalaban sa lane (10% pataas o pababa). Ugnayan, hindi sanhi.",
    timingsLabel: "Item timings sa panalo at talo",
    item: "Item",
    inWins: "Sa panalo",
    inLosses: "Sa talo",
    lanesLabel: "Lane results ayon sa role",
    laneGames: "{games} · {wins} panalo",
    laneResults: "lane {won} panalo, {even} tabla, {lost} talo",
    efficiency: "lane efficiency {pct}%",
    noLaneRole: "{games} na walang lane role.",
    roles: { safe: "Safe lane", mid: "Mid", off: "Off lane", jungle: "Jungle" },
  },
  build: {
    kicker: "Items",
    title: "Ang build mo laban sa mga pro",
    description:
      "Ang mga item na pinakamadalas bilhin ng mga pro kay {hero}, ayon sa rank, at kung gaano mo kadalas binibili ang bawat isa (sa {games} laro mong may purchase data).",
    footer:
      "Binibigay ng OpenDota ang bilang ng pro purchases nang walang bilang ng laro, kaya rank ang ipinapakita para sa mga pro, hindi porsyento.",
    proRankMid: "#{rank} na mid game item ng mga pro",
    proRankLate: "#{rank} na late game item ng mga pro",
    you: "Ikaw: {pct}%",
    rarely: "bihira",
  },
  progress: {
    kicker: "Progreso",
    title: "Gumagaling ka ba gamit si {hero}?",
    description:
      "Ang huling {half} laro mo laban sa {half} bago nito (mula sa {games} pinakabago mo gamit si {hero}). Ang mga linya ay 5-game rolling average.",
    footer:
      "Nagbabago ang per-minute stats depende sa role at haba ng laro, kaya puwedeng galing ang pagbabago sa paglalaro ng ibang position.",
    points: "{v} pts",
    stats: {
      gpm: "Gold kada minuto",
      xpm: "XP kada minuto",
      lhpm: "Last hits kada minuto",
      kda: "KDA ratio",
      winRate: "Win rate",
    },
  },
  lanes: {
    kicker: "Lanes at roles",
    title: "Kung saan ka naglalaro",
    sampleLast: "Ang huling {games} mo sa nakaraang {days} araw",
    samplePlaced: "{n} ang nailagay sa isang position",
    sampleNoLane: "{games} na walang lane data",
    sampleUnplaced: "{games} na hindi mabasa ang position",
    sampleSource:
      "Galing ang mga position sa lane data ng OpenDota (parsed replays) at sa roles ng hero.",
    noPublicGames: "Walang public na laro sa nakaraang {days} araw.",
    noLaneData:
      "Wala pang lane data ang mga bago mong laro. Alam lang ng OpenDota ang lanes para sa parsed replays.",
    listLabel: "Mga position",
    placedShare: "{pct}% ng mga nailagay na laro",
    noGames: "Walang laro",
    heroesAs: "Mga hero bilang {pos}",
    faded: "Malabo ang win rate na wala pang {n} laro: kulang pa para masabi.",
  },
  detail: {
    notFoundTitle: "Hindi nahanap ang hero",
    title: "Ikaw gamit si {name}",
    loading: "Nilo-load ang hero",
    back: "Lahat ng hero",
    noGamesTitle: "Wala ka pang laro gamit si {name}",
    noGamesBody:
      "Wala sa mga na-import mong match ang gamit si {name}. Maglaro ng ilan at lalabas sila rito.",
    loadingPublic: "Nilo-load ang public win rate",
    loadingProgress: "Nilo-load ang progreso mo",
    loadingItems: "Nilo-load ang items",
    loadingMatchups: "Nilo-load ang matchups",
    recordLabel: "Ang record mo",
    winRate: "Win rate",
    games: "Mga laro",
    lastPlayed: "Huling nilaro {ago}",
    kda: "KDA ratio",
    averages: "Avg {kills} kills · {deaths} deaths · {assists} assists",
    noFarm: "Wala pang farm data para sa hero na ito",
    farmUnavailable: "Hindi available ngayon",
    farmDetail: "Average sa huling {games} mo gamit ang hero na ito",
    matchHistory: "Match history",
    recentOn: "Mga bagong match gamit si {name}",
    viewAll: "Tingnan lahat ng {matches}",
  },
  notFound: {
    title: "Hindi nahanap ang hero",
    body: "Walang Dota hero na may ganyang ID. Pumili na lang ng isa sa mga hero mo.",
    back: "Bumalik sa mga hero mo",
  },
};
