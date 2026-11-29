import { r } from '../common';
import type { DrugProfile } from '../types';
import { ideas, point, rxDose, rxDrug, rxFreq, rxOral, teachBack } from './build';

/** Verify doses, levels and monitoring against the current BNF, NICE CG185 and NICE NG222 before release. */
const AT_NIGHT = ['at night|nocte|bedtime|in the evening|once (a |per )?day|once daily|\\bod\\b'];

export const lithium: DrugProfile = {
  id: 'lithium',
  name: 'Lithium',
  drugClass: 'Mood stabiliser',
  areaId: 'psych',
  summary:
    'Lithium is the first-line long-term treatment for bipolar disorder, and an add-on in resistant depression. It has a narrow therapeutic range: levels are taken 12 hours after the dose, it is prescribed by brand, and dehydration, NSAIDs, ACE inhibitors and diuretics can tip it into toxicity.',
  keyPoints: [
    'First-line long-term mood stabiliser in bipolar disorder (NICE CG185); also augments antidepressants in resistant depression and reduces suicide. Prescribe by brand: preparations differ in bioavailability.',
    'Toxicity: coarse tremor, vomiting and diarrhoea, ataxia, slurred speech, confusion, seizures. Levels rise with dehydration, NSAIDs, ACE inhibitors, ARBs and thiazides. Long term: hypothyroidism, hypercalcaemia, nephrogenic diabetes insipidus, CKD. Teratogenic (Ebstein’s anomaly).',
    'Level 12 hours after the dose, weekly until stable (usual target 0.6–0.8 mmol/L), then every 3 months in the first year and every 6 months after. U&E and eGFR, TFTs, calcium and weight every 6 months.',
  ],
  verify: ['BNF: lithium', 'NICE CG185 Bipolar disorder', 'NICE NG222 Depression in adults', 'NPSA lithium safety alert'],
  viva: {
    uses: [
      {
        id: 'li-uses',
        tier: 1,
        prompt: 'What is lithium used for?',
        items: [
          r(
            'bipolar',
            'Bipolar disorder: first-line long-term mood stabiliser',
            'core',
            ['bipolar|mood stabil|maintenance|prophyla'],
            'NICE CG185.',
          ),
          r('mania', 'Acute mania (usually after an antipsychotic)', 'extra', ['mania|manic'], ''),
          r(
            'depression',
            'Augmenting an antidepressant in resistant depression',
            'core',
            ['resistant depression|augment|add ?on|depress'],
            'NICE NG222.',
          ),
          r('suicide', 'It lowers the risk of suicide', 'extra', ['suicid'], 'A specific benefit in mood disorders.'),
        ],
      },
      {
        id: 'li-brand',
        tier: 2,
        prompt: 'Why is lithium prescribed by brand?',
        items: [
          r(
            'narrow',
            'Narrow therapeutic range: small changes in level matter',
            'core',
            ['narrow|therapeutic (index|range|window)|toxic'],
            '',
          ),
          r(
            'bioavail',
            'Brands and preparations differ in bioavailability',
            'core',
            ['bioavailab|absorb|differ|release'],
            'Switching brand can change the level.',
          ),
          r(
            'liquid',
            'Liquid (citrate) and tablet (carbonate) doses are not the same mg for mg',
            'extra',
            ['liquid|citrate|carbonate|not interchangeable'],
            '',
          ),
        ],
        probe: {
          prompt: 'What level do you aim for, and when is the sample taken?',
          items: [
            r('target', '0.6–0.8 mmol/L for most people', 'core', ['0 ?6|0 ?8'], 'Up to 1.0 if relapse or mania on lower levels.'),
            r(
              'timing',
              '12 hours after the last dose',
              'core',
              ['12 hours|twelve hours|12 ?h'],
              'So the evening dose is taken before a morning blood test.',
            ),
            r(
              'weekly',
              'Weekly after starting and after each dose change, until stable',
              'core',
              ['weekly|every week|after (each|every|a) (dose )?change'],
              '',
            ),
          ],
        },
      },
    ],
    safety: [
      {
        id: 'li-se',
        tier: 1,
        prompt: 'What are the side effects of lithium?',
        items: [
          r('tremor', 'Fine tremor', 'core', ['fine tremor|tremor'], 'A coarse tremor suggests toxicity.'),
          r(
            'polyuria',
            'Thirst and passing lots of urine (nephrogenic diabetes insipidus)',
            'core',
            ['polyuria|polydipsia|thirst|urine|diabetes insipidus|\\bndi\\b'],
            '',
          ),
          r('thyroid', 'Hypothyroidism', 'core', ['thyroid'], ''),
          r('calcium', 'Hypercalcaemia (hyperparathyroidism)', 'extra', ['calcium|parathyroid'], ''),
          r('kidney', 'Chronic kidney disease long term', 'core', ['kidney|renal|ckd|egfr'], ''),
          r('weight', 'Weight gain', 'extra', ['weight'], ''),
          r('ebstein', 'Teratogenic: Ebstein’s anomaly of the heart', 'core', ['ebstein|teratogen|pregnan|heart defect'], ''),
        ],
      },
      {
        id: 'li-interact',
        tier: 2,
        prompt: 'Why do NSAIDs, ACE inhibitors and thiazide diuretics matter for someone on lithium?',
        items: [
          r(
            'excretion',
            'They reduce how much lithium the kidneys excrete',
            'core',
            ['excret|clearance|kidney|renal'],
            'Lithium is handled like sodium.',
          ),
          r('levels', 'So levels rise and can become toxic', 'core', ['level|toxic|rise|increase'], ''),
          r('dehydration', 'Dehydration does the same: vomiting, diarrhoea, heat', 'core', ['dehydrat|vomit|diarr|heat|fluid'], ''),
          r('avoid', 'Avoid them, or check levels and U&E soon after starting one', 'extra', ['avoid|check|monitor|recheck'], ''),
        ],
        probe: {
          prompt: 'What are the signs of lithium toxicity?',
          items: [
            r('coarse', 'Coarse tremor', 'core', ['coarse'], ''),
            r('gi', 'Vomiting and diarrhoea', 'core', ['vomit|diarr|nause'], ''),
            r('cerebellar', 'Ataxia and slurred speech', 'core', ['ataxi|unsteady|slur|dysarthr|cerebellar'], ''),
            r('cns', 'Confusion, drowsiness, seizures, coma', 'redflag', ['confus|drows|seizure|fit|coma'], ''),
          ],
        },
      },
    ],
    monitoring: [
      {
        id: 'li-monitor',
        tier: 1,
        prompt: 'How is lithium monitored?',
        items: [
          r(
            'levels',
            'Levels: weekly until stable, then every 3 months for a year, then every 6 months',
            'core',
            ['level|3 months|6 months|weekly'],
            'Every 3 months long term in older people, those on interacting drugs, or with poor adherence.',
          ),
          r(
            'bloods',
            'U&E and eGFR, TFTs and calcium every 6 months',
            'core',
            ['\\bu (and )?e\\b|\\bu ?es?\\b|egfr|renal|kidney|tft|thyroid|calcium'],
            '',
          ),
          r('weight', 'Weight or BMI', 'extra', ['weight|bmi'], ''),
          r('baseline', 'Baseline before starting, and an ECG if there is cardiac risk', 'extra', ['baseline|before|\\becg\\b'], ''),
          r('record', 'A lithium record book or card', 'extra', ['record book|booklet|card|pack'], 'NPSA lithium safety pack.'),
        ],
      },
      {
        id: 'li-toxic',
        tier: 3,
        prompt: 'Interpret these results and say what you would do.',
        data: 'On lithium for 2 years; started ibuprofen for back pain 10 days ago, then 3 days of diarrhoea. Lithium 1.9 mmol/L (12 h post-dose) · Na 131 · urea 14.2 · creatinine 168 µmol/L (baseline 80). Coarse tremor, unsteady, drowsy.',
        items: [
          r('toxicity', 'Lithium toxicity', 'redflag', ['toxic'], ''),
          r('aki', 'Acute kidney injury: both cause and effect', 'core', ['\\baki\\b|kidney|renal|creatinine'], ''),
          r('stop', 'Stop lithium and the ibuprofen', 'core', ['stop|withhold|omit'], ''),
          r('admit', 'Admit: IV fluids, repeat levels, ECG, neuro observations', 'core', ['admit|fluid|repeat|ecg|observ'], ''),
          r(
            'dialysis',
            'Haemodialysis if severe, with neurological signs or poor renal function',
            'extra',
            ['dialys|haemofilt|renal (team|replacement)'],
            '',
          ),
        ],
      },
    ],
  },
  counsel: [
    ideas('li_ideas', 'lithium'),
    point(
      'li_what',
      'What it does',
      ['steady|stabil|prevent(s)? (highs|lows|relapse|episodes)|highs and lows|mood (swings|episodes)'],
      'Lithium keeps your mood steady and prevents future highs and lows. It is a long-term treatment.',
      'People take medicines they understand.',
    ),
    point(
      'li_levels',
      'Blood levels',
      ['blood (test|level)|level|12 hours'],
      'We check the lithium level with a blood test, 12 hours after your dose: weekly at first, then every 3 months, then every 6 months. Take your evening dose, then come for the blood test the next morning before your next dose.',
      'Narrow therapeutic range.',
    ),
    point(
      'li_toxicity',
      'Signs of toxicity',
      ['toxic|too (high|much)|vomit|diarr|coarse|shak|unsteady|slur|confus'],
      'If you get sickness or diarrhoea, a coarse shake, unsteadiness, slurred speech or confusion, the level may be too high: stop it and get help the same day.',
      'Toxicity can be fatal and is often triggered by illness.',
      { weight: 'redflag' },
    ),
    point(
      'li_fluids',
      'Fluids and illness',
      ['drink (plenty|enough)|fluid|dehydrat|hot weather|sick day|ill(ness)?'],
      'Drink plenty, especially in hot weather or when exercising. If you can’t keep fluids down, contact us: you may need to pause the lithium.',
      'Dehydration raises levels.',
    ),
    point(
      'li_interact',
      'Other medicines',
      ['ibuprofen|nsaid|anti ?inflammator|other (medicine|medication|tablet)|pharmacist|water tablet|diuretic|blood pressure'],
      'Some medicines raise lithium levels, especially anti-inflammatories like ibuprofen, some blood pressure tablets and water tablets. Always say you take lithium, and check with a pharmacist before buying anything.',
      'NSAIDs, ACE inhibitors, ARBs and thiazides.',
    ),
    point(
      'li_se',
      'Common side effects',
      ['side effect|tremor|thirst|pass(ing)? (more )?urine|weight|thyroid|kidney'],
      'Common side effects are a fine tremor, thirst and passing more urine, and weight gain. Over years it can affect the thyroid and kidneys, which is why we check bloods.',
      'Expected effects, and the reason for monitoring.',
    ),
    point(
      'li_brand',
      'Same brand',
      ['brand|same (make|type|tablet)|priadel'],
      'Always take the same brand, because different brands give different levels.',
      'Bioavailability differs.',
      { weight: 'extra' },
    ),
    point(
      'li_stop',
      'Don’t stop suddenly',
      ['stop(ping)? (suddenly|abruptly)|don t stop|do not stop|come off'],
      'Don’t stop it suddenly unless you have signs of toxicity: stopping abruptly can bring on a relapse, especially mania.',
      'Rebound mania.',
    ),
    point(
      'li_pregnancy',
      'Pregnancy',
      ['pregnan|contracept|baby'],
      'Lithium can affect a baby’s heart, so use reliable contraception and talk to us before trying for a baby. Don’t stop it suddenly if you find you are pregnant: see us urgently.',
      'Ebstein’s anomaly; specialist planning.',
      { tag: 'fertile', defaultAnswer: 'Okay, that’s good to know.' },
    ),
    point(
      'li_record',
      'Record book',
      ['record (book|booklet)|booklet|alert card|card'],
      'You’ll get a lithium record book: bring it to every blood test and appointment.',
      'NPSA safety pack.',
      { weight: 'extra' },
    ),
    teachBack('li_teachback'),
  ],
  patients: [
    {
      id: 'li_bipolar',
      indication: 'Bipolar disorder (maintenance after a manic episode)',
      difficulty: 1,
      patient: {
        name: 'Liam Patel',
        age: 34,
        sex: 'male',
        setting: 'Community mental health clinic',
        opening: 'The psychiatrist said lithium is the best way to stop this happening again. Isn’t it a bit old-fashioned?',
      },
      summary:
        'Liam Patel, 34. Bipolar I disorder, recovering from a manic episode that needed admission; now on olanzapine. Starting lithium for long-term prevention. Weight 82 kg. eGFR over 90, TFTs, calcium and ECG normal. Plays five-a-side and takes ibuprofen for knocks. No known drug allergies.',
      answers: {
        li_ideas: 'My mate said it’s what they used to give people in asylums.',
        li_interact: 'I take ibuprofen after football. Is that a problem?',
        li_fluids: 'I play football twice a week. I’ll make sure I drink plenty.',
        li_teachback:
          'One tablet at night, same brand, blood test 12 hours after the dose, drink plenty, no ibuprofen, and if I’m sick, shaky or unsteady I stop it and get help.',
      },
      concerns: [
        { itemId: 'li_interact', text: 'I take ibuprofen after football. Is that a problem?' },
        { itemId: 'li_levels', text: 'Why do I need so many blood tests?' },
        { itemId: 'li_toxicity', text: 'What happens if the level gets too high?' },
      ],
      rx: [
        rxDrug('Lithium carbonate, by brand (e.g. Priadel)', ['lithium|priadel|camcolit']),
        rxDose('400 mg', ['400 ?mg'], 'BNF: a usual starting dose, then adjusted to the level.'),
        rxOral,
        rxFreq('Once daily at night', AT_NIGHT, 'At night, so the 12-hour level falls in the morning.'),
        r(
          'rx_level',
          'Level 12 hours after the dose, 1 week after starting',
          'core',
          ['level|12 hours|1 week|one week'],
          'Then weekly after each change until stable.',
          undefined,
          'Prescription',
        ),
      ],
      rxDistractors: [
        {
          label: 'Lithium citrate liquid, same mg dose',
          match: ['citrate|liquid'],
          whyNot: 'Liquid and tablet doses are not the same mg for mg. Prescribe the brand and preparation.',
        },
        {
          label: 'Any brand the pharmacy has in stock',
          match: ['any brand|in stock|generic'],
          whyNot: 'Brands differ in bioavailability: prescribe by brand and keep it the same.',
        },
        {
          label: 'Level 4 hours after the dose',
          match: ['4 hours|4 ?h(ou)?rs?\\b|four hours'],
          whyNot: 'Levels are taken 12 hours after the dose.',
        },
      ],
      review: [
        {
          id: 'li-low',
          label: 'One week later',
          prompt: 'One week in, his lithium level is 0.4 mmol/L, taken 12 hours after the dose. He feels well. What do you do?',
          items: [
            r('low', 'Below the target range (0.6–0.8 mmol/L)', 'core', ['below|low|subtherapeutic|target'], ''),
            r('adherence', 'Check he is taking it and the sample timing was right', 'core', ['adheren|taking it|timing|12 hours'], ''),
            r('increase', 'Increase the dose (e.g. to 600 mg at night)', 'core', ['increase|up|raise|600'], ''),
            r('recheck', 'Recheck the level a week after the change', 'core', ['recheck|repeat|week'], ''),
          ],
        },
      ],
      pearl:
        'Prescribe lithium by brand, at night, and check the level 12 hours after the dose a week after starting and after every change. Warn about ibuprofen, dehydration and the signs of toxicity.',
    },
    {
      id: 'li_resistant',
      indication: 'Resistant depression (augmentation), on ramipril',
      difficulty: 2,
      tags: ['fertile'],
      patient: {
        name: 'Grace Adeyemi',
        age: 45,
        sex: 'female',
        setting: 'Psychiatry outpatient clinic',
        opening: 'I’ve tried three antidepressants. Now they want to add lithium. Is it safe with my blood pressure tablets?',
      },
      summary:
        'Grace Adeyemi, 45. Recurrent depression, not responding to sertraline then mirtazapine; now on venlafaxine 225 mg. Lithium is to be added as augmentation. Hypertension on ramipril 5 mg once daily. Weight 74 kg. eGFR 72, TFTs and calcium normal. Has a hormonal coil (IUS). No known drug allergies.',
      answers: {
        li_ideas: 'I’m worried about my kidneys. My mum had kidney problems.',
        li_interact: 'So my ramipril could push the level up? Will someone tell my GP?',
        li_pregnancy: 'I have the coil, and we’re not planning any more children.',
        li_teachback:
          'One tablet at night, same brand, blood test 12 hours after, tell everyone I’m on lithium because of my ramipril, drink plenty, and get help if I’m sick or shaky.',
      },
      concerns: [
        { itemId: 'li_interact', text: 'Is it safe with my blood pressure tablets?' },
        { itemId: 'li_se', text: 'Will it damage my kidneys? My mum had kidney problems.' },
        { itemId: 'li_stop', text: 'If I feel better, can I just stop it?' },
      ],
      rx: [
        rxDrug('Lithium carbonate, by brand (e.g. Priadel)', ['lithium|priadel|camcolit']),
        rxDose('200 mg', ['200 ?mg'], 'Start low with an interacting drug (ramipril), then adjust to the level.'),
        rxOral,
        rxFreq('Once daily at night', AT_NIGHT, ''),
        r(
          'rx_level',
          'Level and U&E 1 week after starting (on ramipril)',
          'core',
          ['level|\\bu (and )?e\\b|\\bu ?es?\\b|renal|1 week|one week'],
          'ACE inhibitors raise lithium levels.',
          undefined,
          'Prescription',
        ),
      ],
      rxDistractors: [
        {
          label: 'Stop the ramipril',
          match: ['stop (the )?ramipril'],
          whyNot: 'She needs it for her blood pressure. Start lithium low and monitor more closely instead.',
        },
        {
          label: 'Stop the venlafaxine when lithium starts',
          match: ['stop (the )?venlafaxine'],
          whyNot: 'Lithium is added to the antidepressant as augmentation.',
        },
        {
          label: 'Ibuprofen for her knee pain',
          match: ['ibuprofen|naproxen|nsaid'],
          whyNot: 'NSAIDs raise lithium levels. Use paracetamol.',
        },
      ],
      review: [
        {
          id: 'li-dv',
          label: 'Six months later',
          prompt:
            'Six months later she has had diarrhoea and vomiting for 3 days. She has a coarse tremor and is unsteady. Lithium 2.1 mmol/L, creatinine 150 µmol/L (baseline 85). What do you do?',
          items: [
            r('toxicity', 'Lithium toxicity triggered by dehydration (and ramipril)', 'redflag', ['toxic'], ''),
            r('stop', 'Stop lithium; hold ramipril while she is dehydrated (sick-day rules)', 'core', ['stop|withhold|hold|sick ?day'], ''),
            r('admit', 'Admit: IV fluids, U&E, repeat levels, ECG', 'core', ['admit|fluid|repeat|\\becg\\b|hospital'], ''),
            r('dialysis', 'Discuss haemodialysis with the renal team if she worsens', 'extra', ['dialys|renal team|nephrolog'], ''),
          ],
        },
      ],
      pearl:
        'ACE inhibitors, ARBs, thiazides and NSAIDs raise lithium levels. Start low, monitor U&E and levels closely, and teach sick-day rules: stop lithium (and the ACE inhibitor) when dehydrated.',
    },
  ],
};
