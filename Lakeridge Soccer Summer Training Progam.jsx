import { useState } from "react";

// ─── LAKERIDGE HIGH SCHOOL BRAND ─────────────────────────────────────────────
const MAROON   = "#4A90C4";  // Columbia Blue — primary
const WHITE    = "#FFFFFF";
const OFF_WHITE= "#EFF5FB";
const GRAY     = "#555555";
const LGRAY    = "#999999";
const BORDER   = "#DDDDDD";
const DARK_TXT = "#1A1A1A";
const F        = "'Open Sans', Arial, sans-serif";

const LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMYAAADiCAMAAAAieEhPAAAAS1BMVEVMaXH9txz9txz9txz9txz9txz9txy0xeGYtNz9txy3xNv///97o9f9txz/1Ib+xlyEqdrz9vv/4qz/+ev/7cvd5vXM2Oz9ujD9vj+5YYPuAAAAC3RSTlMAu5rwT3vZ/f0d8exbbw4AAAAJcEhZcwAACxMAAAsTAQCanBgAAA+9SURBVHic1V1nk6s6DA2EYm4KJUDy/3/pHXCTwUVu2V19eDPvzibkoGZb0vHl8pPSVTWXquouf1G6qmgeilyLurr8KemqQoUgofwdJF191YPY5Vr+CfPqSvpzH4/+Oc2v2yaveX4+e/7vjz8AhGuinygCKLOA8suBdNSt388zBiqv55ua1hd8pKuK7Z02pe+zageITV7TZ/+rIrdCgId6Pauj4ckKYheqkSYrDvZjmHgonxpUP9+kjEtLZV1G8M+3V5/bsCqqiv757KnyK68PAlUsLbkDGUgLoEy7QrLhoNbNfsy8A8Hpvtq9YhK/cx3uZyGrQDL3+XBQg5I/Zld+g0bxma0gNhmESl7ZcDDrBi66P6tCohAfXEwgNhlW/uXPPDiYdUNfvM1buPJDMbZ3u5CFffn2jq6p49XRusWjrqhPcviL4thWhbzQNouXUgmXy79/rdC844V1mxZ7l1coQr/79triVZ0eBbfudXvWyGFUCBQv8EE8jhkfCvEouF2Mu10MNxyMBqBwucUJxzOpWSkoWKBZxXOcH33Pviju7Ot3N69TophU62av6+14W7t7B6C43xdhVomilYKC/RZC/2/aNgcux5j8/ILJMAp117lQsGfMWyjpXI4RhOLO3tQrkToqgII6t7DcPbCXjiXYh7r34ovizszKHUTQKJ4HFMyk9vRkeVOddIwRlS9UGYQ6ooPVbtxHFMBsry6TYp91526NrKnU0QHjFihYlNpzU+UwqT4kSKnqmB2Wi5BC5i6JYpAm5YxSc6hjAO/4INZtVqlB7pJm0YpY27hewRPtGIRo7I4ksaoOBClpFtQz9mVb54gNLEo5TYruljRL+DGBVXXARcET5NLW+t2NeAVOkxr4DqPVO7lrqeDOe5rcJZRxdSmjx5mUQHE7/am0quAMuP2QN8tdw/GbUauQGWdSAsXt/LfiYcHOIa1CBilhU73jBdXSv10o2CJT/8cLd47QdZUp6i88tRYuZbxQiY/l0mnS/jXFiNrxu36IsqgbUGqWynD6N8ul714Lg5pwH+zjpSHqE4xNbe/g7aWM/vE4K155XBAKEPWJv5alMpzLc5lLX2YfDw5VWwqedD8E5XPSIAf0euMxa2GMMaFqV4bGpNhjHV9b4ZUhXe2h14Z4bVWUMtoAJTd4Zcjw/dA+LiridkZlSBhJlCHD9+NtWY4EwiiNyhgQkaMQCZx42FSv/0QbDgMo424KgFfrp3vkNgPY1FNvhREwZLxsjTAKhCrdO1e6gt1rP5P2tcXAEC56XpwitLGlPr0q7+b9xIM+cE0IozMrA5FVpYO7N+DyHPjRGz4S7uLSKjTx0hmpCrMqLS/lYTLD8IDbcKvQxUtX3pAOjjgmFCubB0N+/pPg9GezKffioPZwcPkbHyabCl+MyB+iswqXkjdVvrCHOuI3PozIg5eGwrhXqx2UAao0/saPKc/IIOCJ4mJTMUhYV//wYPbwyfTA4G2TDJjaH+I4AbOGB/0r+RiXDPeITWzNV0QG47aegPnZlPiN5iOUlS8dywDXsL3PVexzukibEqnNcp41hgaqxuoajnMqL5viUY/t2tu7zcN9A5V5zQxf0H6EW8XZFK+sW45IW3tAMYv8JaaHgwP1zivlnIS+alshZ+WuUQQEqsmavuSRzMms7Cnn9EUUBkWxmv9iClhRuQKVWmyqDesplE2xCiI1qcH8pBDXqI1nFKfjylPRrPKzKQBj1DtieF1gC5muF0oMfVvbZ9HrKeUMutW/L1tQRKaNFtfQAe2q4fm49YRhcKVwm5IwbOtsZla0H1A048ogR/xgrNbQHlQXL1xpQzHr3a6a6uAaiE34JqsDRRscp7AwxJt8gtZ44RrI9hBWZTL+9Whb9qSBIXDQxt9r3bmXMXoYRhRtuIPjYQgc1EE2IJ6uQWGYIY8ijATUBAq+uCNoD6UKsZ2ZGX+nIV+oSTakXoYKuFSI6GCmHuLpGndrY/EglRFSEtiyONbAReMvB+KTNe53a2PxKjwjqHiJWFPpOrHpHAzOq8Sn3a1tn9CKuGfwF4a1vbqeLqiQKKwIRxHOwyrJMt7g+tGAQpiEdh1BYU2AEd3Ezt2fC0hYC5gioAkwtDtBRFx8qyZZ08IY5E4geMJJ+Pjo82A5BxPWVqgIDYD67b7/cZvX7xlaHn3vsbJKk4roBrvy+O/bAEyRRHt4C7rsI/qIS3GM5987O5C2TePec+xIkE/VCyke74OMqSZQRIkipJU5TZC69eEtVOdDs/brKBbpGLEN9pZWiy+hmJIMA8lz8fXnUFSxKKg6cM1pOVDM+/Y+GoW5Q+87KN6JUOzqYFWHr5kVGQGKRMPi0TML3tJmQEHb01mT/Vfco71lQKF0dn/BPUSX+pSafmAfQGHbudw4xE54Sk6iAKce8uI4TIg3aUer4QxKThzytKvPQsxRfQOHVMW8MzMkyRea8Us22WQ5pYwRyWYx7ed1SYfDoZvzCS0nd0AUiFdOZpHdzTmO9PlcFs3oYXY2nheKY8LTIATBYKWFMh9bDeXkEDwQaQ2Lnx2883MgdY3CypHU00U71RcIkLoDRwqOmsIDBiyC5pQSQ58TBSM7F9WZP2gHQtLCyJItTLQ1kPFlaYe/B+PCuLUgi9BtjUbydRgXznSmMpYdmLL+AIwLU8iJP25pdYPeeBiv78K4XCpG0vmE9GssnSzrRsFGiJedRUyYZONWpOKlmOix3Wi6zvfzSFRFxcuookb64qSrOf/rW6eTvwLjcrkAFtjPc1IcxadciBvo/I5Kdk/pn8+Zcqn6FcyQPF3fQ+LToCElnichhXRV2RxgrGEwkvycGOmqmnE++2+rMHOpXxWPHqx0g/npRTQZemU/xFzqd8W7WyYJaUVqcc9K2GFkOCmM6gcY/8AC1w4jIG382MrQ1bq0/qm1SJp4K7Nf9Zfj7fDzSbyq6rKAVzbEpI0fgVHx1YciwfH28wNpo6sNF0749ab/aPbr4HqW7jP6baux/fcTEG9jeFCSbC/6/jmfT0eCiGK/Gm8raUv9k92ZoRHyq+NtJQ4RnsaDndBA9bV4WzX2Ix0gXsqIZTMLAmE+YJOy/NZAVRmPO7fDTs7SORBC2nbxrDhHLQyruiiKchsLw9+0cTh8Hte4c/R4MrNa3GOCKFNpSwHxRY3osfxOSV81rjADzWlNWE8OH8u/qkm4dJfJPiA4jan0EOfhHb12YpaX8VSuK6LgDSypO19CPbyE7R/25mlqffLukvQgkJSbhpZUYOgWVt7jZTjpQYRvNkrY+mGl5T1cF5KnkSqUXaDh3fNQHZWpli8MKkcXleIaZeCJ2MruRzK4l3pdSK7evFDXqMUObbDWo5WLNvI1ROMYjs+yxR6qDGvM1lx6EifDYKcz9MsancJjYoShoEjYcXQSm1lbROVbIgYYysVEOScFQmnFr8qAqAGGgiLrnIA427nGjMAR/i2F84qKPBJIud+oxI/aMo/+ioosQsLCbXUgftTC0F5RkUcCF+nNgWZXB0N/RUUeEZw0ZZgyFvo1GheHFxPlngIKu1Sjk5cWECMMeeVH/lkmQcV3DRt+W9j3nNMfuJgo+2RZ2IUzlRxSIiYY8BaZ7INMbYhNddLoxXHYaWkIphXzj5UFkU41MhsQEwwwrIjgRSaeHYVGniOPZuhSN055bFWUFPb288uhXflg2xJ8YMUujqPsQ7hzvwsY6wHTe4dTCXmfgJV1QGXhCG3xJurMBqrHvhT1LCWnHXr8zBT2VnKXwC2u+B525bMbSAmWrKerfkSoQA25w4uBoQScmpzooBqraXVwgEQxehHxOqQytKpg4q8Qeb+R4LUyX/FNT5L5wnswd5W5Sejlc7cL2fe6JTjxCtglytksAaTRImGVieNtg5o6j5uOQ6DgV7HT4pNAEuAgkp8LMI1di7rqNGVTcdpku13GSULPUcjn8WomW9b7o1Cd7fWkzr7LtSjqXfYL5ZXjy9bQx7SvaZwk9Cuc9dyk4Z3quneEFsXfZqBnVURl4rS+UNKGJE0lVjtm9IXMgvdxwNilJLAs6nUnDMByz6sk+rNYvBWEO6ObNPYK12ARd1wagNxu8/TshVp6WPo9r1jV0xUXaeqqoQYwZNUgILpQPs/HJojWshPeApWLGRLcF8lR0HJa2BW2uieYMqsjxyos0tI1XJsDgQKOl6ZgmzOoxLVQUA4eXSyGy/G+SJpVeT5KtscigDQNtf5UK7kOSuUjczbNqryGk3aPNbSCNo3JaNkNqIdEhd3DlevkeEMVD+U5dorD1vBAxb45UwnWr/Y2QXFM+ihELxLPql/Y75rlYCYiGQ+uK3B4NOdLgx9FcT+QYTu6HWWOOWbVHOVZD1nUEqiraZMxiPaPx0fJqjlrOAg5hh4XDH1Ez1WfDa4dumBwYjtF8h/J+Z51IW+pUED8rFdoCdbdDc2Qtzfd4H6cjCIPsLWFI+CqazdbVv2mtEIZ/DDbkf6YbKk17sgzqYwHB3cuRn6ltGeCdcxtG79MBg3Buhfd+O+QVXhGgb356xcKoeHmQLDudylOmsaXDATrhePqr6hHLumXwevtuB8VzuFxuY/3IxOvIVsDG7bn9V3+Ly6pQsjNRLBuuRM2TuQFOukOHkaaMjQE65YbeqMErClTKYSA+4nK7zAqqyvjJAohgA37zFaXhVGZbbdeCTdaZLQ2dHtVxf0O/V99nwwIGR080sl7FERhp1e4uaL2W+0NoNA2m6TuGOHvjZW+ATdXMJBhdaJQGJUT4DiQLqYYoCAKX66xdzch9a2ovMyUFvZxHGdZ2mx8uR086x+SxFnaFFLxkjAcLvKbyxlaPF8u7DSMwCGLYLTI1oFRrwN9nTeIG1VviaeMja6t0vemlqcOM2sj5oiFgNM+ypdbelHGDlEFYmpQQPt8NPgwBmkfICSwmobly1VxeCtEuU5L897kUOrtNAupeWekVapP7CsxfLl79pDJyisyKsr/6N8bB/I5T9fuPHyEStu2y6HoxG+ww/Hlsom6my8QpZTKkoU2nIiBbfesMxA23YcnaT1SxmIio7zmCChftAGcgPCSFWJqW+3CMH6lDkdxZCi10mEOihPKBh9bZGeDkYgZ+tumCL4Q8ORfrs+DsLdRQ4dJDj4IQLiUD1kZejOU1yR7SPxJpJn9Hok9NzDLshdIl2XR1DxmVlhDKV/hyHj3z0nprXhtnSOyNWm/LNRbuNZVjSCVj3/kie3jQfk+jv1IRfidZubIaMXg+966SnR+6eVaKs1uwUDcDAqgCcrev2mEUuqxNEiGASSQEx0m0ALs4wpX/oalqjduBCplrXYcRgIpD3SY08xl2ghrlFeX8LnJpQNcLxYpfjMGHR2mBkL9S4i+fOgwFTs69Mz+EemqzQ93qapfB+A/myMu/lDoyKsAAAAASUVORK5CYII=";

// ─── VERIFIED YOUTUBE LINKS ──────────────────────────────────────────────────
const YT = {
  // Strength
  gobletSquat:   "https://www.youtube.com/watch?v=MeIiIdhvXT4",
  rdl:           "https://www.youtube.com/watch?v=2SHsk9AzdjA",
  pushUp:        "https://www.youtube.com/watch?v=IODxDxX7oi4",
  boxJump:       "https://www.youtube.com/watch?v=h1YkVa7mnRU",
  copen:         "https://www.youtube.com/watch?v=heD6wWwrVcg",
  deadBug:       "https://www.youtube.com/watch?v=bxn9FBrt4-A",
  nordic:        "https://www.youtube.com/watch?v=_e9vFU9-tkc",
  hipFlex:       "https://www.youtube.com/watch?v=CZLm8-NQDVM",
  singleLeg:     "https://www.youtube.com/watch?v=Dtgh2_LFkBQ",
  squat:         "https://www.youtube.com/watch?v=nhoikoUEI8U",
  trapBar:       "https://www.youtube.com/watch?v=Vu4oXIRzx7w",
  pistoSqt:      "https://www.youtube.com/watch?v=yNrG0dxSEbU",
  pallofSub:     "https://www.youtube.com/watch?v=bxn9FBrt4-A",  // replaced by dead bug variation
  depthJump:     "https://www.youtube.com/watch?v=NvSkuYwNxco",
  broadJump:     "https://www.youtube.com/watch?v=3gVR0Ff_DBk",
  latBound:      "https://www.youtube.com/watch?v=VcWKRDAja_8",
  powerClean:    "https://www.youtube.com/watch?v=Wq-4jyPF1MM",
  foam:          "https://www.youtube.com/watch?v=WfDuNCZoho8",
  // Cardio / Running
  zone2:         "https://www.youtube.com/watch?v=xxDQODiV6jg",
  sprintTech:    "https://www.youtube.com/watch?v=FfuHfASyqkg",
  maxVelocity:   "https://www.youtube.com/watch?v=wLDTlDxAmaI",
  intervals:     "https://www.youtube.com/watch?v=Fwlw8Iz2bsk",
  soccerHIIT:    "https://www.youtube.com/watch?v=MnEVSLdzrRE",
  hashmarks:     "https://www.youtube.com/watch?v=D8RQj-1_Vtc",
  aSkip:         "https://www.youtube.com/watch?v=JPzYHi5iKmo",
  tDrill:        "https://www.youtube.com/watch?v=MEuT0aRco9I",
  proAgility:    "https://www.youtube.com/watch?v=tYhCJd7LaBU",
  agility7:      "https://www.youtube.com/watch?v=wl5UpQo626o",
  cod505:        "https://www.youtube.com/watch?v=_aeYgmjCPi0",
  codSolo:       "https://www.youtube.com/watch?v=GiHPDeBvPL8",
  soccerSpeed:   "https://www.youtube.com/watch?v=BswRzWK5e0o",
  // Ball work
  wallPass:      "https://www.youtube.com/watch?v=LHSJbFE43Xg",
  wallAdvanced:  "https://www.youtube.com/watch?v=RJLGeWgERQU",
  wallDrills11:  "https://www.youtube.com/watch?v=xJGHMjrHU3c",
  rebound:       "https://www.youtube.com/watch?v=HdwviHBnUEc",
  turns:         "https://www.youtube.com/watch?v=Kq8yGgtKwfI",
  dribSolo:      "https://www.youtube.com/watch?v=_H8I8O03obs",
  shooting5:     "https://www.youtube.com/watch?v=QDb5-cMIbjM",
  wallShooting:  "https://www.youtube.com/watch?v=ch7-i_-jhjM",
  insideOut:     "https://www.youtube.com/watch?v=xJGHMjrHU3c",
  fifa:          "https://www.youtube.com/watch?v=pK5jcQalrSs",
  soccerFit:     "https://www.youtube.com/watch?v=rVjLbtKus6k",
  flyingSprints: "https://www.youtube.com/watch?v=DbDg_S54WqE",
  soccerCOD:     "https://www.youtube.com/watch?v=5chHNhbdrxE",
  soloDribShoot: "https://www.youtube.com/watch?v=NJK_sS_wxpo",
  coneDribble:   "https://www.youtube.com/watch?v=y3veoqA2ICo",
};

const PHASES = [
  { id:"foundation", label:"Foundation", weeks:"Wks 1–3", desc:"Build the base. Low intensity, high form focus." },
  { id:"build",      label:"Build",      weeks:"Wks 4–6", desc:"Increase load. Introduce explosive movements." },
  { id:"peak",       label:"Peak",       weeks:"Wks 7–8", desc:"Max intensity. Pre-season readiness." },
];

const TAG_COLORS = {
  LIFT:         { bg:"#1B3A5C", text:WHITE },  // Deep navy — strength/foundation
  CARDIO:       { bg:"#4A90C4", text:WHITE },  // Columbia Blue — aerobic/cardio
  BALL:         { bg:"#2E6E9E", text:WHITE },  // Mid blue — technical ball work
  SPEED:        { bg:"#C9A227", text:WHITE },  // Vegas Gold — speed/explosive
  CONDITIONING: { bg:"#A07B10", text:WHITE },  // Deep gold — conditioning/fitness
  REST:         { bg:"#8A9BAD", text:WHITE },  // Muted slate blue — rest
};

// ─── WEIGHT / HEIGHT GUIDE ────────────────────────────────────────────────────
const WEIGHT_GUIDE = [
  {
    label:"Under 140 lbs / Under 5'7\"",
    squat:"65–95 lbs", rdl:"55–85 lbs", bench:"45–65 lbs",
    note:"Focus on form. Use goblet squat before barbell back squat.",
  },
  {
    label:"140–160 lbs / 5'7\"–5'10\"",
    squat:"95–135 lbs", rdl:"85–115 lbs", bench:"65–95 lbs",
    note:"Solid base. Build to 3×8 before increasing load.",
  },
  {
    label:"160–180 lbs / 5'10\"–6'1\"",
    squat:"135–175 lbs", rdl:"115–155 lbs", bench:"95–125 lbs",
    note:"Intermediate load. Prioritize depth and bracing.",
  },
  {
    label:"180+ lbs / 6'1\"+ ",
    squat:"175–225 lbs", rdl:"155–205 lbs", bench:"125–165 lbs",
    note:"Power athlete range. Keep tempo controlled — don't sacrifice form for load.",
  },
];

// ─── SCHEDULE ─────────────────────────────────────────────────────────────────
const schedule = {
  foundation: [
    { day:"Monday", focus:"Strength + Mobility", tag:"LIFT", totalMin:55,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Goblet Squat",                sets:"3 × 10",      note:"Chest up, knees out over toes. Light DB or bodyweight.",   url:YT.gobletSquat },
        { name:"Romanian Deadlift",           sets:"3 × 10",      note:"Hinge at hips, soft knees. 3-second lowering phase.",      url:YT.rdl        },
        { name:"Push-Up Progression",         sets:"3 × 12",      note:"Full range of motion. Incline if needed.",                 url:YT.pushUp     },
        { name:"Copenhagen Plank",            sets:"3 × 20 sec",  note:"Short-lever to start. Hips level throughout.",             url:YT.copen      },
        { name:"Dead Bug",                    sets:"3 × 10",      note:"Opposite arm/leg. Press lower back flat to floor.",        url:YT.deadBug    },
        { name:"Single-Leg Balance",          sets:"3 × 30 sec each", note:"Eyes open → eyes closed. Stand on one leg, stay tall.", url:YT.singleLeg },
        { name:"Hip Flexor Stretch Circuit",  sets:"10 min",      note:"Couch stretch + 90/90. Essential for soccer hip health.",  url:YT.hipFlex    },
      ]},
    { day:"Tuesday", focus:"Aerobic Base + SAQ", tag:"CARDIO", totalMin:55,
      warmup:{ label:"10 min easy jog + dynamic stretching", url:null },
      exercises:[
        { name:"Zone-2 Aerobic Run",            sets:"25 min",     note:"Conversational pace. HR 130–150. Build the aerobic engine.", url:YT.zone2    },
        { name:"Hashmark Footwork — Field Lines",sets:"5 × series",note:"Use yard lines as ladder rungs: in/out, lateral shuffle, single-leg hops down the hash marks.", url:YT.hashmarks },
        { name:"Soccer Lateral Shuffle + Sprint",sets:"5 × 15 yd", note:"Shuffle 5 yd left, 5 yd right, then sprint forward 15 yd. Soccer-specific COD.",  url:YT.codSolo  },
        { name:"A-Skip / B-Skip",              sets:"3 × 30 yd each", note:"Running mechanics fundamentals. A = knee drive, B = paw-back.", url:YT.aSkip  },
        { name:"Single-Leg Balance",           sets:"3 × 30 sec each", note:"Ankle stability. Progress eyes closed.",               url:YT.singleLeg },
      ]},
    { day:"Wednesday", focus:"Technical Ball Work", tag:"BALL", totalMin:50,
      warmup:{ label:"FIFA 11+ Abbreviated — 10 min", url:YT.fifa },
      exercises:[
        { name:"Ball Mastery — Wall Touches",  sets:"8 min",   note:"Toe taps, inside-outside, sole rolls. Both feet. Use wall as target.", url:YT.insideOut },
        { name:"Solo Dribbling Drill — Sprint & Stop", sets:"10 min", note:"Dribble to a line, stop ball dead, turn. Repeat different directions.", url:YT.dribSolo },
        { name:"Combination Turns",            sets:"8 min",   note:"Cruyff, inside hook, outside hook, drag-back. 2 min each at a cone.", url:YT.turns    },
        { name:"Wall Passing — Passing & Control", sets:"12 min", note:"Inside-of-foot pass off wall, control, repeat. Move feet between every touch.", url:YT.wallPass },
        { name:"Shooting — Wall Multi-Touch",  sets:"10 min",  note:"Pass to wall, different first-touch controls: thigh, chest, inside, laces. Then strike.", url:YT.wallDrills11 },
      ]},
    { day:"Thursday", focus:"Lower Body Power + Core", tag:"LIFT", totalMin:55,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Box Jump (low box)",           sets:"3 × 6",       note:"Swing arms, land soft — absorb with hips and knees.",      url:YT.boxJump   },
        { name:"Dead Bug — Contralateral",     sets:"3 × 12",      note:"Anti-rotation core. Replaces pallof press — no band needed.", url:YT.deadBug },
        { name:"Copenhagen Plank",             sets:"3 × 20 sec",  note:"Groin and adductor protection for soccer.",                url:YT.copen     },
        { name:"Nordic Hamstring Curl",        sets:"2 × 5",       note:"Eccentric only — lower slowly, push back up with hands.",  url:YT.nordic    },
        { name:"Single-Leg Balance",           sets:"3 × 30 sec each", note:"Progress to small perturbations at the ankle.",       url:YT.singleLeg },
        { name:"Hip Flexor Stretch Circuit",   sets:"8 min",       note:"Hold each position 60–90 sec. Breathe into the stretch.", url:YT.hipFlex   },
      ]},
    { day:"Friday", focus:"Speed + Solo Drills", tag:"SPEED", totalMin:55,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"10-yd Acceleration Sprints",   sets:"6 ×",          note:"Falling start: lean forward, first step drives behind you. 3/4 effort.", url:YT.sprintTech },
        { name:"Flying 20s",                   sets:"4 ×",          note:"Build over 10 yd, hold max speed for 20 yd. Walk back recovery.", url:YT.maxVelocity },
        { name:"T-Drill",                      sets:"4 ×",          note:"Set cones in T-shape. Time yourself each rep.",           url:YT.tDrill    },
        { name:"Soccer COD Drill — 3 Cone",    sets:"5 ×",          note:"Sprint to near cone, plant and cut 90°, sprint to far cone, return. Time each rep.", url:YT.soccerCOD },
        { name:"Solo Dribbling + Finishing",   sets:"3 × 5 min",    note:"Full solo session: dribble through cones, finish with shot on target or wall.", url:YT.soloDribShoot },
      ]},
    { day:"Saturday", focus:"Conditioning + Technical", tag:"CONDITIONING", totalMin:55,
      warmup:{ label:"10 min easy jog + dynamic warmup", url:null },
      exercises:[
        { name:"Soccer Interval Fitness",      sets:"6 rounds",     note:"Sprint 30s / walk 60s / rest 90s. Full effort every sprint.", url:YT.soccerHIIT },
        { name:"Wall Passing — Both Feet",     sets:"10 min",       note:"1-touch then 2-touch. Stay on toes the whole time.",         url:YT.wallPass   },
        { name:"Cone Dribbling Circuit",        sets:"10 min",       note:"9 cone dribbling patterns — weave, stop-turn, inside-outside. Improves close control and change of direction.", url:YT.coneDribble },
        { name:"Shooting — Wall Touch Combos", sets:"10 min",       note:"Control rebound then shoot. Alternate feet. Vary touch type.", url:YT.wallShooting },
        { name:"Soccer Fitness Benchmark Run", sets:"~10 min",      note:"Run set distance course. Record time for Week 8 comparison.", url:YT.soccerFit },
      ]},
    { day:"Sunday", focus:"Full Rest", tag:"REST", totalMin:0, warmup:null, exercises:[] },
  ],

  build: [
    { day:"Monday", focus:"Strength + Plyometrics", tag:"LIFT", totalMin:60,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Back Squat / Front Squat",  sets:"4 × 6",        note:"5–10% more load than Foundation. Below parallel.",          url:YT.squat      },
        { name:"Romanian Deadlift",         sets:"4 × 8",        note:"3-second lowering every rep. Increase load from Wks 1–3.",  url:YT.rdl        },
        { name:"Depth Jump → Max Jump",     sets:"4 × 4",        note:"Step off low box, land, immediately jump as high as possible.", url:YT.depthJump },
        { name:"Single-Leg Squat Progression", sets:"3 × 10 ea", note:"Box-assisted pistol squat. Build toward unassisted.",       url:YT.pistoSqt   },
        { name:"Copenhagen Plank",          sets:"3 × 30 sec",   note:"Increase hold time from Foundation phase.",                 url:YT.copen      },
        { name:"Dead Bug — Weighted",       sets:"3 × 10",       note:"Hold light DB overhead for anti-rotation load. No band needed.", url:YT.deadBug },
        { name:"Nordic Hamstring Curl",     sets:"3 × 6",        note:"Add one set. Still slow eccentric — do not rush.",          url:YT.nordic     },
      ]},
    { day:"Tuesday", focus:"Interval Running + Agility", tag:"CARDIO", totalMin:55,
      warmup:{ label:"10 min warm-up jog + dynamic", url:null },
      exercises:[
        { name:"Soccer Pro-Level Intervals", sets:"4 × 800m equiv",note:"70–75% max HR. 2 min rest between. Use soccer field laps.", url:YT.intervals  },
        { name:"T-Drill",                   sets:"6 ×",           note:"Record time each rep — benchmark vs Week 1.",               url:YT.tDrill     },
        { name:"5-10-5 Pro Agility",        sets:"6 ×",           note:"Classic soccer lateral COD. Record time.",                  url:YT.proAgility },
        { name:"Hashmark Footwork — Complex",sets:"3 × series",   note:"Two-in/two-out + lateral bounds over yard lines. No ladder needed.", url:YT.hashmarks },
        { name:"Single-Leg Balance",        sets:"2 × 30s each",  note:"Add small perturbations from a partner or self-imposed sway.", url:YT.singleLeg },
      ]},
    { day:"Wednesday", focus:"Technical Ball Work — Advanced", tag:"BALL", totalMin:55,
      warmup:{ label:"FIFA 11+ Abbreviated — 10 min", url:YT.fifa },
      exercises:[
        { name:"Ball Mastery — Speed Focus", sets:"8 min",        note:"All Foundation moves at increased speed. Combo sequences.", url:YT.insideOut  },
        { name:"Cone Dribbling — Change of Direction", sets:"10 min", note:"Set 5–7 cones. Weave with sharp cuts, stop-turns at end cones. Both feet.", url:YT.coneDribble },
        { name:"Turn Combination Circuit",  sets:"8 min",         note:"Cruyff, inside hook, outside hook, drag-back in sequence. 2 min each.", url:YT.turns   },
        { name:"Wall Passing — Advanced Combos", sets:"12 min",   note:"Pass → control → pass. Both feet. Progress to 1-touch. Change angle each minute.", url:YT.wallAdvanced },
        { name:"Shooting — Wall Far Post",  sets:"10 min",        note:"Pass to wall at angle, control touch to side, shoot to far corner target on wall.", url:YT.wallShooting },
      ]},
    { day:"Thursday", focus:"Explosive Lower + Speed", tag:"SPEED", totalMin:60,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Dumbbell Power Clean",      sets:"4 × 4",         note:"Technique over load. Triple extension — ankle, knee, hip.", url:YT.powerClean },
        { name:"Broad Jump",               sets:"4 × 3",          note:"Max distance. Stick landing 2 seconds. Mark distance.",    url:YT.broadJump  },
        { name:"Lateral Bound",            sets:"3 × 8 each",     note:"Explosive push off outside foot. Stick landing each rep.", url:YT.latBound   },
        { name:"Nordic Curl",              sets:"3 × 6",           note:"Feet anchored. Slow controlled descent.",                  url:YT.nordic     },
        { name:"Copenhagen Plank",         sets:"3 × 30 sec",     note:"Adductor health — non-negotiable for soccer.",             url:YT.copen      },
        { name:"Falling-Start Sprint → Max Velocity", sets:"6 × 20 yd", note:"Lean forward, fall into sprint, hold max speed. Full recovery.", url:YT.sprintTech },
        { name:"Hip Flexor + Hamstring Stretch", sets:"8 min",    note:"Held stretches after sprint work.",                        url:YT.hipFlex    },
      ]},
    { day:"Friday", focus:"Max Speed + Soccer Speed", tag:"SPEED", totalMin:60,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Max Velocity Sprints (Flying 30s)", sets:"6 ×",  note:"10 yd build-up, 30 yd max velocity. Full 90s recovery.",   url:YT.flyingSprints },
        { name:"7 Speed & Agility Tests",   sets:"2 rounds",      note:"Complete the 7-test circuit. Record all times for tracking.", url:YT.agility7 },
        { name:"Soccer COD Sprint Circuit", sets:"4 ×",           note:"Set 3 cones in a line. Sprint/cut/sprint pattern. Decelerate sharply at each cone.", url:YT.soccerCOD },
        { name:"Solo Pressing Runs",        sets:"3 × 5 min",     note:"Sprint field lines like pressing — high gear, lots of short bursts.", url:YT.soccerSpeed },
      ]},
    { day:"Saturday", focus:"Lactate Threshold + Technical", tag:"CONDITIONING", totalMin:55,
      warmup:{ label:"10 min easy jog", url:null },
      exercises:[
        { name:"Soccer HIIT — Match Intervals", sets:"15 min",   note:"Pro-level intervals used by Chelsea and Spurs. Match intensity.", url:YT.intervals },
        { name:"Wall Passing — 1-Touch Rhythm", sets:"15 min",   note:"1-touch passing rhythm. Alternate strong/weak foot.",       url:YT.wallPass   },
        { name:"Shooting — Wall Circuit",   sets:"15 min",        note:"Vary distance, angle, touch type. Power then placement.",  url:YT.wallShooting },
        { name:"Foam Roll Recovery",        sets:"10 min",        note:"Quads, IT band, calves, hamstrings. Soccer-specific routine.", url:YT.foam    },
      ]},
    { day:"Sunday", focus:"Full Rest", tag:"REST", totalMin:0, warmup:null, exercises:[] },
  ],

  peak: [
    { day:"Monday", focus:"Heavy Strength + Power", tag:"LIFT", totalMin:65,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Back Squat",               sets:"5 × 5",          note:"80–85% 1RM. Controlled descent. No rounding.",              url:YT.squat     },
        { name:"Trap Bar Deadlift",        sets:"4 × 5",          note:"High hip position. Athletic power pattern.",                url:YT.trapBar   },
        { name:"Depth Jump — Max Height",  sets:"5 × 3",          note:"Step off box, reactive landing, jump as high as possible.", url:YT.depthJump },
        { name:"Single-Leg Squat (Pistol Progress)", sets:"3 × 6 ea", note:"Full depth if possible. Use support if needed.",       url:YT.pistoSqt  },
        { name:"Copenhagen Plank",         sets:"3 × 40 sec",     note:"Peak phase — max hold time. Hips square.",                  url:YT.copen     },
        { name:"Nordic Hamstring Curl",    sets:"3 × 6",           note:"Full eccentric. Partner-anchored or door/bench.",          url:YT.nordic    },
        { name:"Hip Flexor + Quad Stretch",sets:"8 min",           note:"Post-heavy lifting — hold each position 90 seconds.",      url:YT.hipFlex   },
      ]},
    { day:"Tuesday", focus:"High-Intensity Intervals", tag:"CARDIO", totalMin:55,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Soccer HIIT — Peak Phase",   sets:"12 rounds",    note:"30s sprint / 30s jog. Match simulation intensity. No coasting.", url:YT.soccerHIIT },
        { name:"505 Agility Test",           sets:"6 ×",           note:"5 yd sprint, plant, 180° turn, 5 yd back. Record time.",  url:YT.cod505    },
        { name:"Solo Soccer Speed Circuit",  sets:"8 ×",           note:"Dribble through field zones, accelerate to final line, stop and control.", url:YT.soccerSpeed },
        { name:"Single-Leg Balance",         sets:"3 × 30s each",  note:"Eyes closed or on slight incline. Max stability challenge.", url:YT.singleLeg },
      ]},
    { day:"Wednesday", focus:"Technical — Match Speed", tag:"BALL", totalMin:55,
      warmup:{ label:"FIFA 11+ Abbreviated — 10 min", url:YT.fifa },
      exercises:[
        { name:"Ball Mastery — Game Speed",  sets:"10 min",       note:"All Foundation moves at full game speed. Combination sequences.", url:YT.insideOut },
        { name:"Turn + Accelerate Combos",   sets:"10 min",       note:"Execute turn, immediately sprint 10 yd at game pace.",     url:YT.turns     },
        { name:"Cone Dribbling Gauntlet",    sets:"10 min",       note:"Map out 7–9 cone course. Sprint, dribble at speed, stop-turn at each cone, repeat.", url:YT.coneDribble },
        { name:"Wall Passing — 1-Touch Pressure", sets:"10 min",  note:"No 2-touch. Both feet. Vary distance 5–15 yd.",            url:YT.wallAdvanced },
        { name:"Shooting — Wall Power & Placement", sets:"10 min",note:"Instep power shot then inside-foot placement. Far corner targets on wall.", url:YT.wallShooting },
      ]},
    { day:"Thursday", focus:"SAQ Peak", tag:"SPEED", totalMin:60,
      warmup:{ label:"FIFA 11+ Warm-Up — 15 min", url:YT.fifa },
      exercises:[
        { name:"Max Velocity Sprint Session", sets:"6 ×",         note:"Full sprint 30–40 yd. 90s rest. Record times.",            url:YT.flyingSprints },
        { name:"Hill Sprint Acceleration",    sets:"6 × 20 yd",   note:"Replaces resisted sprint. 8–12% grade. Full recovery each.", url:YT.sprintTech },
        { name:"Hashmark Footwork — No Preview", sets:"10 min",   note:"Set your own random pattern down the hash marks. Change it every set.", url:YT.hashmarks },
        { name:"Lateral Sprint to Wall Shot", sets:"8 ×",         note:"Sprint wide, pass off wall at angle, cut to center, finish.", url:YT.wallShooting },
        { name:"5-10-5 — Final Benchmark",    sets:"4 ×",          note:"Record and compare to Week 1 baseline time.",              url:YT.proAgility },
        { name:"Foam Roll + Stretch",         sets:"10 min",       note:"Full lower body. Post-peak session recovery.",             url:YT.foam      },
      ]},
    { day:"Friday", focus:"Peak Conditioning — Solo", tag:"CONDITIONING", totalMin:65,
      warmup:{ label:"FIFA 11+ Full Protocol — 15 min", url:YT.fifa },
      exercises:[
        { name:"Soccer All-Energy System Conditioning", sets:"20 min", note:"Trains alactic, lactic, and aerobic systems. Solo field work.", url:YT.soccerFit },
        { name:"Repeat Sprint Circuit",       sets:"10 × 40 yd",  note:"Sprint field width, walk back. Track total time for all 10.", url:YT.soccerHIIT },
        { name:"Solo Technical Finishing",    sets:"20 min",       note:"Wall passing combos then shooting: instep, chip, volley, inside-foot.", url:YT.wallAdvanced },
      ]},
    { day:"Saturday", focus:"Positional Skills + Recovery", tag:"CONDITIONING", totalMin:50,
      warmup:{ label:"10 min easy jog", url:null },
      exercises:[
        { name:"Soccer Fitness Master Session", sets:"20 min",    note:"Speed, stamina, and agility combined. Solo field training.", url:YT.soccerFit },
        { name:"Individual Technical Work",   sets:"20 min",       note:"Your weakest technical area. Wall passing, turning, or shooting.", url:YT.rebound },
        { name:"Foam Roll Full Body",         sets:"10 min",       note:"Pre-Sunday rest. Every major muscle group.",               url:YT.foam      },
      ]},
    { day:"Sunday", focus:"Full Rest", tag:"REST", totalMin:0, warmup:null, exercises:[] },
  ],
};

const nutritionData = [
  { timing:"Pre-Training (60–90 min before)", icon:"🍌", items:["Complex carbs: oatmeal, banana, toast","Light protein: Greek yogurt, eggs","16–20 oz water before you leave","Avoid high fat or fiber — slows digestion"] },
  { timing:"During Training", icon:"💧", items:["Sip 6–8 oz every 15–20 min","Sports drink for sessions 60+ min","Banana or dates for 90+ min sessions"] },
  { timing:"Post-Training (within 30 min)", icon:"🥛", items:["20–30g protein: chocolate milk, shake, chicken","Fast carbs: rice, fruit, white bread","Rehydrate: 16–24 oz per lb of sweat lost","Electrolytes after heavy sweat sessions"] },
  { timing:"Daily Foundation", icon:"🥗", items:["5–7 servings fruits & vegetables","Lean proteins at every meal","Whole grains: rice, pasta, bread","Healthy fats: avocado, nuts, olive oil","Limit processed food, soda, fried food"] },
];

const injuryData = [
  { title:"FIFA 11+ Warm-Up",       icon:"⚽", desc:"Gold standard for soccer injury prevention. Every session — no exceptions. Reduces ACL injuries by up to 50%.", url:YT.fifa },
  { title:"Ankle Stability Work",   icon:"🦵", desc:"Single-leg balance (eyes open → closed). 3× daily, 30 seconds each. Most underrated drill in the program.", url:YT.singleLeg },
  { title:"Knee Valgus Prevention", icon:"🏋️", desc:"Copenhagen planks and box step-ups protect the knee from collapsing inward — the most common ACL mechanism.", url:YT.copen },
  { title:"Hamstring Health",       icon:"💪", desc:"Nordic hamstring curls 2× per week. Single best exercise to prevent the most common soccer muscle injury. Progress slowly.", url:YT.nordic },
  { title:"Load Management",        icon:"📊", desc:"Never increase total weekly volume by more than 10%. Players returning from injury should start at 70% of listed intensity.", url:null },
  { title:"Sleep 8–10 Hours",       icon:"😴", desc:"Non-negotiable. Growth hormone peaks during sleep. Chronic under-sleep increases injury risk by 1.7×.", url:null },
];

const recoveryData = [
  { title:"Cold Therapy",    icon:"🧊", detail:"Ice baths 10–15 min at 54–60°F after high-intensity sessions. Cold shower is an acceptable substitute. Best within 30 min.", url:null },
  { title:"Active Recovery", icon:"🚶", detail:"Light movement on rest days. Walk, swim, or bike at very low intensity — RPE 2–3 max.", url:null },
  { title:"Foam Rolling",    icon:"🔄", detail:"10 min daily minimum. Target: quads, IT band, calves, glutes, thoracic spine. Slow passes — hold tender spots 20–30 seconds.", url:YT.foam },
  { title:"Compression",     icon:"🩹", detail:"Compression socks or sleeves post-training reduce soreness and speed recovery. Wear 1–2 hours after each session.", url:null },
  { title:"Nutrition Timing",icon:"⏱️", detail:"The 30-minute post-workout window matters. Protein + carbs = fastest muscle repair. Do not skip it after hard sessions.", url:null },
  { title:"Mental Recovery", icon:"🧠", detail:"Device-free wind-down, breathing exercises, and consistent sleep timing all measurably improve recovery.", url:null },
];

function WatchBtn({ url, label="▶ Watch" }) {
  if (!url) return null;
  return (
    <button onClick={(e)=>{ e.stopPropagation(); try{ window.open(url,"_blank","noopener,noreferrer"); }catch(_){} }}
      style={{ display:"inline-flex", alignItems:"center", gap:3, padding:"4px 10px", borderRadius:4,
        background:MAROON, color:WHITE, fontSize:11, fontFamily:F, fontWeight:700,
        border:"none", cursor:"pointer", letterSpacing:.3, whiteSpace:"nowrap", flexShrink:0,
        boxShadow:"0 1px 3px rgba(0,0,0,.3)" }}>
      {label}
    </button>
  );
}

export default function App() {
  if (typeof document !== "undefined" && !document.getElementById("tuhs-font")) {
    const l = document.createElement("link"); l.id="tuhs-font"; l.rel="stylesheet";
    l.href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&display=swap";
    document.head.appendChild(l);
  }

  const [phase,   setPhase]   = useState("foundation");
  const [dayIdx,  setDayIdx]  = useState(0);
  const [tab,     setTab]     = useState("program");
  const [wtOpen,  setWtOpen]  = useState(false);

  const days  = schedule[phase];
  const today = days[dayIdx];
  const tc    = TAG_COLORS[today.tag] || TAG_COLORS.REST;

  return (
    <div style={{ fontFamily:F, background:WHITE, minHeight:"100vh", maxWidth:480, margin:"0 auto", paddingBottom:72 }}>

      {/* HEADER */}
      <div style={{ background:MAROON, padding:"12px 16px", position:"sticky", top:0, zIndex:100, boxShadow:"0 2px 8px rgba(0,0,0,.35)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <img src={LOGO} alt="Lakeridge Pacers" style={{ width:50, height:50, borderRadius:"50%", objectFit:"cover", border:"2px solid rgba(255,255,255,.4)", flexShrink:0 }} />
          <div style={{ flex:1, lineHeight:1.1 }}>
            <div style={{ color:"rgba(255,255,255,.8)", fontSize:10, fontWeight:600, letterSpacing:2, textTransform:"uppercase", marginBottom:2 }}>Lakeridge High School</div>
            <div style={{ color:WHITE, fontSize:17, fontWeight:800, textTransform:"uppercase", letterSpacing:.5, lineHeight:1.1 }}>Summer Soccer Training</div>
            <div style={{ color:"rgba(255,255,255,.7)", fontSize:10, marginTop:2 }}>Lake Oswego, OR · OSAA 6A</div>
          </div>
          <div style={{ background:"rgba(255,255,255,.15)", borderRadius:6, padding:"5px 10px", textAlign:"center", border:"1px solid rgba(255,255,255,.25)" }}>
            <div style={{ color:WHITE, fontSize:20, fontWeight:800, lineHeight:1 }}>8</div>
            <div style={{ color:"rgba(255,255,255,.8)", fontSize:8, fontWeight:700, letterSpacing:2, textTransform:"uppercase" }}>WEEKS</div>
          </div>
        </div>
      </div>

      {/* NAV TABS */}
      <div style={{ display:"flex", background:WHITE, borderBottom:`2px solid ${BORDER}`, position:"sticky", top:78, zIndex:99 }}>
        {[{id:"program",label:"📋 Program"},{id:"weights",label:"🏋️ Weights"},{id:"recovery",label:"💆 Recovery"},{id:"nutrition",label:"🥗 Nutrition"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ flex:1, padding:"10px 2px", border:"none",
            borderBottom:tab===t.id?`3px solid ${MAROON}`:"3px solid transparent",
            background:WHITE, color:tab===t.id?MAROON:LGRAY,
            fontSize:9, fontFamily:F, fontWeight:tab===t.id?800:600, cursor:"pointer", transition:"all .15s" }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ══ PROGRAM ══ */}
      {tab==="program" && (
        <div>
          {/* Phase selector */}
          <div style={{ background:OFF_WHITE, borderBottom:`1px solid ${BORDER}`, padding:"12px 14px" }}>
            <div style={{ fontSize:10, fontWeight:700, color:LGRAY, letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>Select Training Phase</div>
            <div style={{ display:"flex", gap:8 }}>
              {PHASES.map(p=>(
                <button key={p.id} onClick={()=>{setPhase(p.id);setDayIdx(0);}} style={{ flex:1, padding:"10px 6px", borderRadius:6,
                  border:phase===p.id?`2px solid ${MAROON}`:`2px solid ${BORDER}`,
                  background:phase===p.id?MAROON:WHITE, color:phase===p.id?WHITE:GRAY,
                  fontSize:11, fontFamily:F, fontWeight:700, cursor:"pointer", textAlign:"center" }}>
                  <div style={{ fontSize:13, fontWeight:800 }}>{p.label}</div>
                  <div style={{ fontSize:9, opacity:.8, marginTop:1 }}>{p.weeks}</div>
                </button>
              ))}
            </div>
            <div style={{ marginTop:8, fontSize:11, color:GRAY, paddingLeft:4 }}>{PHASES.find(p=>p.id===phase).desc}</div>
          </div>

          {/* Day tabs */}
          <div style={{ overflowX:"auto", background:WHITE, borderBottom:`1px solid ${BORDER}`, padding:"10px 14px 8px" }}>
            <div style={{ display:"flex", gap:6, minWidth:"max-content" }}>
              {days.map((d,i)=>{
                const dc=TAG_COLORS[d.tag]||TAG_COLORS.REST;
                const active=dayIdx===i;
                return (
                  <button key={i} onClick={()=>setDayIdx(i)} style={{ padding:"6px 10px", borderRadius:5,
                    border:active?`2px solid ${dc.bg}`:`2px solid ${BORDER}`,
                    background:active?dc.bg:WHITE, color:active?WHITE:GRAY,
                    fontSize:9, fontFamily:F, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap", minWidth:48, textAlign:"center" }}>
                    <div style={{ fontSize:10, fontWeight:800 }}>{d.day.slice(0,3).toUpperCase()}</div>
                    <div style={{ fontSize:8, marginTop:1 }}>{d.tag}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Day card */}
          <div style={{ padding:"14px" }}>
            <div style={{ borderRadius:8, overflow:"hidden", border:`1px solid ${BORDER}`, boxShadow:"0 1px 4px rgba(0,0,0,.08)" }}>
              <div style={{ background:tc.bg, padding:"14px 16px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <div style={{ color:WHITE, fontSize:22, fontWeight:800, textTransform:"uppercase", lineHeight:1 }}>{today.day}</div>
                    <div style={{ color:"rgba(255,255,255,.85)", fontSize:13, fontWeight:600, marginTop:3 }}>{today.focus}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ background:"rgba(255,255,255,.2)", color:WHITE, fontSize:9, fontWeight:800, letterSpacing:1.5, padding:"3px 10px", borderRadius:20, textTransform:"uppercase" }}>{today.tag}</div>
                    {today.totalMin>0 && <div style={{ color:"rgba(255,255,255,.7)", fontSize:10, marginTop:4 }}>~{today.totalMin} min</div>}
                  </div>
                </div>
                {today.warmup && (
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:10, padding:"8px 10px", background:"rgba(0,0,0,.2)", borderRadius:6, gap:8 }}>
                    <span style={{ color:"rgba(255,255,255,.9)", fontSize:11, fontWeight:600 }}>🔥 Warm-Up: {today.warmup.label}</span>
                    {today.warmup.url && <WatchBtn url={today.warmup.url} />}
                  </div>
                )}
              </div>

              {today.exercises.length===0 ? (
                <div style={{ padding:36, textAlign:"center", background:OFF_WHITE }}>
                  <div style={{ fontSize:44 }}>🛌</div>
                  <div style={{ fontSize:18, fontWeight:800, color:DARK_TXT, marginTop:8, textTransform:"uppercase" }}>Full Rest Day</div>
                  <div style={{ fontSize:12, color:GRAY, marginTop:6 }}>Sleep 8–10 hours. Hydrate. Light walk if restless. Zero training.</div>
                </div>
              ) : today.exercises.map((ex,i)=>(
                <div key={i} style={{ padding:"12px 16px", borderBottom:i<today.exercises.length-1?`1px solid ${BORDER}`:"none", background:i%2===0?WHITE:OFF_WHITE }}>
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8 }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, fontWeight:700, color:DARK_TXT, marginBottom:3 }}>{ex.name}</div>
                      <div style={{ fontSize:11, color:GRAY, lineHeight:1.4 }}>{ex.note}</div>
                    </div>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6, flexShrink:0 }}>
                      <div style={{ background:MAROON, color:WHITE, fontSize:11, fontWeight:800, padding:"3px 10px", borderRadius:4 }}>{ex.sets}</div>
                      {ex.url && <WatchBtn url={ex.url} label="▶ How-To" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══ WEIGHTS GUIDE ══ */}
      {tab==="weights" && (
        <div style={{ padding:"16px 14px" }}>
          <div style={{ background:MAROON, borderRadius:8, padding:"14px 16px", marginBottom:16, color:WHITE }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, textTransform:"uppercase", opacity:.8, marginBottom:4 }}>Lifting Guide</div>
            <div style={{ fontSize:22, fontWeight:800, textTransform:"uppercase" }}>Starting Weights</div>
            <div style={{ fontSize:12, opacity:.85, marginTop:4 }}>Use these as starting-point ranges. Add weight only when form is perfect for all reps in all sets.</div>
          </div>

          <div style={{ background:"#FFF8E1", border:"1px solid #FFD54F", borderRadius:8, padding:12, marginBottom:16, fontSize:11, color:"#5D4037" }}>
            ⚠️ <strong>Important:</strong> These are guidelines, not requirements. If a weight feels too heavy to maintain perfect form, drop down immediately. Form always comes first.
          </div>

          {WEIGHT_GUIDE.map((g,i)=>(
            <div key={i} style={{ background:WHITE, border:`1px solid ${BORDER}`, borderRadius:8, padding:"14px 16px", marginBottom:12, borderLeft:`4px solid ${MAROON}`, boxShadow:"0 1px 3px rgba(0,0,0,.06)" }}>
              <div style={{ fontSize:13, fontWeight:800, color:MAROON, marginBottom:10 }}>{g.label}</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:10 }}>
                {[["Back Squat",g.squat],["RDL",g.rdl],["Bench / Push",g.bench]].map(([name,val])=>(
                  <div key={name} style={{ background:OFF_WHITE, borderRadius:6, padding:"8px 6px", textAlign:"center" }}>
                    <div style={{ fontSize:9, color:LGRAY, textTransform:"uppercase", letterSpacing:.5, marginBottom:3 }}>{name}</div>
                    <div style={{ fontSize:14, fontWeight:800, color:DARK_TXT }}>{val}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize:11, color:GRAY, fontStyle:"italic" }}>💡 {g.note}</div>
            </div>
          ))}

          <div style={{ background:OFF_WHITE, border:`1px solid ${BORDER}`, borderRadius:8, padding:14 }}>
            <div style={{ fontSize:13, fontWeight:800, color:MAROON, marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>📈 Progression Rules</div>
            {[
              "Add weight only when you complete all sets/reps with perfect form",
              "Upper body: increase by 5 lbs at a time",
              "Lower body: increase by 10 lbs at a time",
              "If a set breaks down technically, stay at that weight next session",
              "Week 1 of each phase: drop back 10% and re-earn the weight",
              "Freshmen: always start at the bottom of each range",
            ].map((item,i)=>(
              <div key={i} style={{ fontSize:12, color:DARK_TXT, padding:"5px 0", borderBottom:i<5?`1px solid ${BORDER}`:"none", display:"flex", gap:8 }}>
                <span style={{ color:MAROON, fontWeight:700 }}>✓</span> {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ RECOVERY ══ */}
      {tab==="recovery" && (
        <div style={{ padding:"16px 14px" }}>
          <div style={{ background:MAROON, borderRadius:8, padding:"14px 16px", marginBottom:16, color:WHITE }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, textTransform:"uppercase", opacity:.8, marginBottom:4 }}>Recovery + Injury Prevention</div>
            <div style={{ fontSize:22, fontWeight:800, textTransform:"uppercase" }}>Train. Recover. Dominate.</div>
            <div style={{ fontSize:12, opacity:.85, marginTop:4 }}>Fitness is built during recovery, not during the workout.</div>
          </div>

          <div style={{ fontSize:12, fontWeight:800, color:MAROON, letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>Recovery Protocols</div>
          {recoveryData.map((r,i)=>(
            <div key={i} style={{ background:WHITE, border:`1px solid ${BORDER}`, borderRadius:8, padding:"13px 16px", marginBottom:10, borderLeft:`4px solid ${MAROON}`, boxShadow:"0 1px 3px rgba(0,0,0,.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                <span style={{ fontSize:20 }}>{r.icon}</span>
                <span style={{ fontSize:14, fontWeight:700, color:DARK_TXT }}>{r.title}</span>
                {r.url && <div style={{ marginLeft:"auto" }}><WatchBtn url={r.url} label="▶ Video" /></div>}
              </div>
              <div style={{ fontSize:12, color:GRAY, lineHeight:1.5 }}>{r.detail}</div>
            </div>
          ))}

          <div style={{ fontSize:12, fontWeight:800, color:MAROON, letterSpacing:1, textTransform:"uppercase", margin:"16px 0 8px" }}>Injury Prevention</div>
          {injuryData.map((item,i)=>(
            <div key={i} style={{ background:WHITE, border:`1px solid ${BORDER}`, borderRadius:8, padding:"13px 16px", marginBottom:10, borderLeft:`4px solid ${MAROON}`, boxShadow:"0 1px 3px rgba(0,0,0,.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                <span style={{ fontSize:20 }}>{item.icon}</span>
                <span style={{ fontSize:14, fontWeight:700, color:DARK_TXT }}>{item.title}</span>
                {item.url && <div style={{ marginLeft:"auto" }}><WatchBtn url={item.url} label="▶ Video" /></div>}
              </div>
              <div style={{ fontSize:12, color:GRAY, lineHeight:1.5 }}>{item.desc}</div>
            </div>
          ))}

          <div style={{ background:"#FFF5F5", border:`1px solid #F5C6C6`, borderRadius:8, padding:14 }}>
            <div style={{ fontSize:13, fontWeight:800, color:MAROON, marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>⚠️ Red Flags — Stop & Report</div>
            {["Sharp joint pain (different from normal soreness)","Swelling in ankle, knee, or hip","Pain that worsens during activity","Any pop or snap sound during movement","Groin pain that limits your stride"].map((item,i)=>(
              <div key={i} style={{ fontSize:12, color:DARK_TXT, padding:"5px 0", borderBottom:i<4?`1px solid #F5C6C6`:"none", display:"flex", gap:8 }}>
                <span style={{ color:"#CC0000", fontWeight:700 }}>●</span> {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ NUTRITION ══ */}
      {tab==="nutrition" && (
        <div style={{ padding:"16px 14px" }}>
          <div style={{ background:MAROON, borderRadius:8, padding:"14px 16px", marginBottom:16, color:WHITE }}>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, textTransform:"uppercase", opacity:.8, marginBottom:4 }}>Fueling the Athlete</div>
            <div style={{ fontSize:22, fontWeight:800, textTransform:"uppercase" }}>Food is Training.</div>
            <div style={{ fontSize:12, opacity:.85, marginTop:4 }}>Athletes need 2,800–3,500 cal/day. Carbs power soccer. Protein builds it.</div>
          </div>
          {nutritionData.map((s,i)=>(
            <div key={i} style={{ background:WHITE, border:`1px solid ${BORDER}`, borderRadius:8, padding:"13px 16px", marginBottom:10, borderLeft:`4px solid ${MAROON}`, boxShadow:"0 1px 3px rgba(0,0,0,.06)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                <span style={{ fontSize:20 }}>{s.icon}</span>
                <span style={{ fontSize:13, fontWeight:700, color:DARK_TXT }}>{s.timing}</span>
              </div>
              {s.items.map((item,j)=>(
                <div key={j} style={{ fontSize:12, color:GRAY, padding:"3px 0", borderBottom:j<s.items.length-1?`1px solid ${BORDER}`:"none" }}>• {item}</div>
              ))}
            </div>
          ))}
          <div style={{ background:OFF_WHITE, border:`1px solid ${BORDER}`, borderRadius:8, padding:14 }}>
            <div style={{ fontSize:13, fontWeight:800, color:MAROON, marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>💧 Hydration Rule</div>
            <div style={{ fontSize:12, color:DARK_TXT, lineHeight:1.7 }}>
              Drink half your body weight (lbs) in oz of water daily. Add 16–24 oz per training hour.<br/><br/>
              <strong>Example:</strong> 160 lb player = 80 oz baseline + 20 oz per hour.<br/><br/>
              <strong style={{ color:MAROON }}>Warning:</strong> Dark yellow urine = already dehydrated. Do not wait until you feel thirsty.
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:480,
        padding:"8px 16px", background:MAROON, display:"flex", justifyContent:"space-between", alignItems:"center",
        boxShadow:"0 -2px 8px rgba(0,0,0,.25)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <img src={LOGO} alt="Logo" style={{ width:26, height:26, borderRadius:"50%", objectFit:"cover" }} />
          <span style={{ color:WHITE, fontSize:11, fontWeight:700 }}>Lakeridge High School</span>
        </div>
        <span style={{ color:"rgba(255,255,255,.7)", fontSize:10, fontWeight:600 }}>Summer 2026</span>
      </div>
    </div>
  );
}
