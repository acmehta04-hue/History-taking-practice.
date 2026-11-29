import { r } from '../common';
import type { DrugProfile } from '../types';
import { ideas, point, rxDose, rxDrug, rxFreq, rxOral, teachBack } from './build';

/**
 * Verify doses and the MHRA valproate measures (2023–2024: two-specialist rule
 * for new patients under 55, the Pregnancy Prevention Programme, and the
 * precautionary advice for men) against the current BNF and MHRA guidance
 * before release.
 */
const TWICE = ['twice (a |per )?day|twice daily|\\bbd\\b|every 12 hours|morning and (night|evening)'];
const THREE_TIMES = ['three times|\\btds\\b|8 hourly|every 8 hours'];

export const sodiumValproate: DrugProfile = {
  id: 'sodium-valproate',
  name: 'Sodium valproate',
  drugClass: 'Antiepileptic and mood stabiliser',
  areaId: 'neuro',
  summary:
    'Valproate is a broad-spectrum antiepileptic, very effective in generalised epilepsies such as juvenile myoclonic epilepsy, and a mood stabiliser in bipolar disorder. It is highly teratogenic: new patients under 55 need two specialists to agree, and anyone who could become pregnant must be on the Pregnancy Prevention Programme.',
  keyPoints: [
    'Uses: generalised epilepsies (tonic–clonic, myoclonic, absence), status epilepticus (IV, second line), bipolar mania and maintenance (valproate semisodium). Increases GABA activity and blocks sodium channels.',
    'Teratogenic: about 1 in 10 babies have major malformations (neural tube, heart, cleft) and up to 4 in 10 have neurodevelopmental problems. Also: liver toxicity, pancreatitis, low platelets, hyperammonaemia, weight gain, tremor and hair loss.',
    'LFTs and FBC before starting and during the first 6 months. Levels are not routine. Women who could become pregnant: highly effective contraception, pregnancy tests and an annual specialist review with a signed risk acknowledgement form.',
  ],
  verify: [
    'BNF: sodium valproate, valproate semisodium',
    'MHRA Drug Safety Update: valproate (January 2024 measures; men, 2024)',
    'NICE NG217 Epilepsies',
    'NICE CG185 Bipolar disorder',
    'DVLA: assessing fitness to drive (epilepsy)',
  ],
  viva: {
    uses: [
      {
        id: 'va-uses',
        tier: 1,
        prompt: 'What is valproate used for?',
        items: [
          r(
            'generalised',
            'Generalised epilepsies: tonic–clonic, myoclonic and absence seizures',
            'core',
            ['generali[sz]ed|tonic|myoclon|absence|\\bjme\\b|epilep'],
            '',
          ),
          r('status', 'Status epilepticus (IV, second line)', 'extra', ['status'], ''),
          r('bipolar', 'Bipolar disorder: mania and maintenance', 'core', ['bipolar|mania|manic|mood'], ''),
          r('migraine', 'Migraine prophylaxis (off-label, specialist)', 'extra', ['migraine'], ''),
        ],
      },
      {
        id: 'va-jme',
        tier: 2,
        prompt: 'Why is valproate effective in juvenile myoclonic epilepsy, and which drugs should be avoided?',
        items: [
          r(
            'broad',
            'Broad spectrum: covers myoclonic, absence and tonic–clonic seizures',
            'core',
            ['broad|all (seizure )?types|spectrum'],
            '',
          ),
          r(
            'avoid',
            'Carbamazepine, phenytoin and oxcarbazepine can worsen myoclonic and absence seizures',
            'core',
            ['carbamazepine|phenytoin|oxcarbazepine|sodium channel'],
            '',
          ),
          r('lamotrigine', 'Lamotrigine can also worsen myoclonus', 'extra', ['lamotrigine'], ''),
        ],
        probe: {
          prompt: 'How does valproate work?',
          items: [
            r('gaba', 'Increases GABA activity', 'core', ['gaba'], ''),
            r('sodium', 'Blocks voltage-gated sodium channels', 'core', ['sodium channel|sodium'], ''),
            r('calcium', 'Blocks T-type calcium channels (absence seizures)', 'extra', ['calcium|t ?type'], ''),
          ],
        },
      },
    ],
    safety: [
      {
        id: 'va-se',
        tier: 1,
        prompt: 'What are the side effects of valproate?',
        items: [
          r('terato', 'Teratogenic', 'redflag', ['teratogen|pregnan|birth defect|neural tube|spina bifida'], ''),
          r('liver', 'Liver toxicity', 'core', ['liver|hepat'], 'Highest risk in the first 6 months.'),
          r('pancreatitis', 'Pancreatitis', 'core', ['pancrea'], ''),
          r('platelets', 'Low platelets: bruising and bleeding', 'core', ['platelet|thrombocytopen|bruis|bleed'], ''),
          r('ammonia', 'Hyperammonaemia: drowsiness, confusion', 'extra', ['ammon|encephalopath'], ''),
          r('common', 'Common: weight gain, tremor, hair loss, nausea', 'core', ['weight|tremor|hair|nause'], ''),
        ],
      },
      {
        id: 'va-ppp',
        tier: 2,
        prompt: 'Why is valproate so restricted in people under 55?',
        items: [
          r(
            'malformation',
            'About 1 in 10 babies exposed in pregnancy have major birth defects',
            'core',
            ['birth defect|malformation|1 in 10|10|neural tube|spina bifida|heart|cleft'],
            'Neural tube defects, heart defects, cleft lip and palate.',
          ),
          r(
            'neurodev',
            'Up to 4 in 10 have neurodevelopmental problems (autism, ADHD, learning difficulties)',
            'core',
            ['neurodevelop|autism|adhd|learning|developmental|4 in 10|40'],
            '',
          ),
          r(
            'two',
            'New patients under 55 need two specialists to agree there is no alternative',
            'core',
            ['two specialists|2 specialists|second specialist|under 55'],
            'MHRA, January 2024.',
          ),
          r(
            'men',
            'Men: a possible risk too; use effective contraception during and for 3 months after',
            'extra',
            ['men|male|father|3 months'],
            'MHRA precautionary advice, 2024.',
          ),
        ],
        probe: {
          prompt: 'What does the Pregnancy Prevention Programme involve?',
          items: [
            r(
              'contraception',
              'Highly effective contraception (e.g. implant, IUS, copper coil)',
              'core',
              ['contracept|implant|\\bius\\b|coil|\\biud\\b|long acting'],
              'User-independent methods.',
            ),
            r('test', 'Pregnancy tests before starting and when needed', 'core', ['pregnancy test|test'], ''),
            r(
              'annual',
              'Annual specialist review with a signed risk acknowledgement form',
              'core',
              ['annual|yearly|form|acknowledg|sign'],
              '',
            ),
            r('leaflet', 'Patient guide and the warning on every pack', 'extra', ['guide|leaflet|card|pack|warning'], ''),
          ],
        },
      },
    ],
    monitoring: [
      {
        id: 'va-monitor',
        tier: 1,
        prompt: 'How is valproate monitored?',
        items: [
          r('lft', 'LFTs before starting and during the first 6 months', 'core', ['lft|liver'], ''),
          r('fbc', 'FBC (platelets) before starting and before surgery', 'core', ['fbc|blood count|platelet'], ''),
          r('levels', 'Levels are not routine: only for adherence or toxicity', 'core', ['level|not routine|adheren'], ''),
          r('weight', 'Weight', 'extra', ['weight|bmi'], ''),
          r('ppp', 'Women who could become pregnant: annual review and pregnancy tests', 'core', ['annual|pregnan|review|form'], ''),
        ],
      },
      {
        id: 'va-liver',
        tier: 3,
        prompt: 'Six weeks after starting valproate he is drowsy and vomiting. Interpret these results and say what you would do.',
        data: 'ALT 312 U/L (under 40) · bilirubin 48 µmol/L · INR 1.8 · ammonia 120 µmol/L (under 50) · amylase normal · glucose 5.1',
        items: [
          r('hepatotox', 'Valproate liver toxicity: a raised INR means liver failure', 'redflag', ['liver|hepat|inr|synthetic'], ''),
          r('ammonia', 'Hyperammonaemia: explains the drowsiness', 'core', ['ammon|encephalopath|drows'], ''),
          r('stop', 'Stop valproate and get urgent specialist advice', 'core', ['stop|withhold|urgent|specialist|neurolog|psychiatr'], ''),
          r('admit', 'Admit; involve the liver team', 'core', ['admit|hospital|hepatolog|liver (team|unit)'], ''),
          r('pancreas', 'Amylase normal: no pancreatitis', 'extra', ['amylase|pancrea'], ''),
        ],
      },
    ],
  },
  counsel: [
    ideas('va_ideas', 'valproate'),
    point(
      'va_what',
      'What it does',
      ['calm(s)?|steady|stabil|prevent(s)? (seizures|fits|highs|episodes)|control(s)? (seizures|fits)|electrical'],
      'Valproate calms overactive signals in the brain: it prevents seizures and steadies mood.',
      'People take medicines they understand.',
    ),
    point(
      'va_how',
      'How to take it',
      ['with (or after )?food|same time|swallow (it )?whole|twice (a )?day|three times'],
      'Take it at the same times each day, with or after food, and swallow the tablets whole.',
      'Reduces stomach upset; modified-release tablets must not be crushed.',
    ),
    point(
      'va_stop',
      'Don’t stop suddenly',
      ['stop(ping)? (suddenly|abruptly)|don t stop|do not stop|come off'],
      'Don’t stop it suddenly: that can bring on seizures, or a relapse of mood.',
      'Withdrawal seizures and relapse.',
    ),
    point(
      'va_se',
      'Common side effects',
      ['side effect|nause|weight|hair|tremor|shak'],
      'Some people feel sick at first, put on weight, get a slight tremor or notice hair thinning. Tell us if these bother you.',
      'Expected and manageable.',
    ),
    point(
      'va_serious',
      'Serious warning signs',
      ['liver|jaundice|yellow|pancrea|tummy pain|stomach pain|bruis|bleed|vomit'],
      'Get help the same day if you have yellow skin or eyes, severe tummy pain, repeated vomiting, unusual drowsiness, or bruising or bleeding.',
      'Liver failure, pancreatitis, low platelets, hyperammonaemia.',
      { weight: 'redflag' },
    ),
    point(
      'va_bloods',
      'Blood tests',
      ['blood test|monitor|liver (test|function)|check (your )?(blood|liver)'],
      'We’ll check your liver and blood count before you start and in the first few months.',
      'Liver toxicity is highest in the first 6 months.',
    ),
    point(
      'va_pregnancy',
      'Pregnancy Prevention Programme',
      ['pregnan|contracept|baby|coil|birth defect|form'],
      'Valproate can seriously harm a baby: about 1 in 10 have birth defects and up to 4 in 10 have learning or developmental problems. You must use highly effective contraception, have pregnancy tests, and see your specialist every year to sign a form. If you think you might be pregnant, don’t stop it: see us urgently.',
      'The MHRA Pregnancy Prevention Programme.',
      { weight: 'redflag', tag: 'fertile', defaultAnswer: 'Okay. That’s a lot to take in.' },
    ),
    point(
      'va_driving',
      'Driving',
      ['driv|dvla'],
      'You must not drive until you have been free of seizures for a year, and you need to tell the DVLA.',
      'DVLA rules for epilepsy.',
      { tag: 'epilepsy', defaultAnswer: 'I didn’t realise that.' },
    ),
    point(
      'va_interact',
      'Other medicines',
      ['other (medicine|medication|tablet)|pharmacist|aspirin|antibiotic|tell'],
      'Some medicines interact with valproate, including some antibiotics and other epilepsy drugs. Always say you take it, and check with a pharmacist before buying anything.',
      'Carbapenems lower valproate levels; valproate raises lamotrigine levels.',
    ),
    point(
      'va_alcohol',
      'Alcohol',
      ['alcohol|drink|units'],
      'Keep alcohol low: it adds to drowsiness, strains the liver and can trigger seizures.',
      'Additive sedation; seizure threshold.',
      { weight: 'extra' },
    ),
    teachBack('va_teachback'),
  ],
  patients: [
    {
      id: 'va_bipolar',
      indication: 'Bipolar disorder, lithium stopped for CKD',
      difficulty: 1,
      patient: {
        name: 'Peter Lawson',
        age: 62,
        sex: 'male',
        setting: 'Psychiatry outpatient clinic, with his wife',
        opening: 'They’ve taken me off lithium because of my kidneys. What’s this new one going to do to me?',
      },
      summary:
        'Peter Lawson, 62. Bipolar I disorder, well controlled on lithium for 15 years until his eGFR fell to 38; lithium has been stopped. Starting valproate semisodium for maintenance. Weight 88 kg. LFTs and FBC normal. Takes ramipril 5 mg and atorvastatin 20 mg. Drinks about 10 units a week. No known drug allergies.',
      answers: {
        va_ideas: 'Lithium worked for years. I’m worried this won’t.',
        va_se: 'I’ve already put on weight over the years. Will it be worse?',
        va_alcohol: 'I have a couple of pints on a Saturday. Is that all right?',
        va_teachback:
          'One tablet three times a day with food, blood tests in the first few months, don’t stop suddenly, and get help if I go yellow, get bad tummy pain or bruise easily.',
      },
      concerns: [
        { itemId: 'va_se', text: 'I’ve already put on weight. Will this make it worse?' },
        { itemId: 'va_bloods', text: 'Do I still need all those blood tests?' },
        { itemId: 'va_serious', text: 'What should I look out for?' },
      ],
      rx: [
        rxDrug('Valproate semisodium (Depakote)', ['valpro|depakote']),
        rxDose('250 mg', ['250 ?mg'], 'BNF: for mania, start 750 mg a day in divided doses, then adjust.'),
        rxOral,
        rxFreq('Three times daily', THREE_TIMES, ''),
        r(
          'rx_bloods',
          'LFTs and FBC before starting and during the first 6 months',
          'core',
          ['lft|liver|fbc|blood count|platelet|6 months'],
          'Liver toxicity and low platelets.',
          undefined,
          'Prescription',
        ),
      ],
      rxDistractors: [
        {
          label: 'Restart lithium',
          match: ['restart lithium|lithium instead|back on lithium'],
          whyNot: 'His kidney function fell on lithium (eGFR 38): that is why it is being replaced.',
        },
        {
          label: 'Monthly plasma valproate levels',
          match: ['valproate level|plasma level|drug level'],
          whyNot: 'Levels don’t guide routine dosing: check them only for adherence or toxicity.',
        },
        {
          label: 'Sodium valproate at the same dose',
          match: ['sodium valproate'],
          whyNot: 'Valproate semisodium (Depakote) is the form licensed for mania; the two are not interchangeable mg for mg.',
        },
      ],
      review: [
        {
          id: 'va-platelets',
          label: 'Three weeks later',
          prompt:
            'Three weeks later his mood has settled, but his wife has noticed bruises on his arms. Platelets 62 ×10⁹/L (150–400). What do you do?',
          items: [
            r('cause', 'Valproate-induced thrombocytopenia', 'core', ['thrombocytopen|platelet|valpro'], ''),
            r('bleeding', 'Ask about bleeding; check FBC, film and clotting urgently', 'core', ['bleed|film|clott|repeat|urgent|fbc'], ''),
            r('dose', 'Discuss reducing or stopping valproate with his psychiatrist', 'core', ['reduce|lower|stop|psychiatr|discuss'], ''),
            r('avoid', 'Avoid aspirin and NSAIDs', 'extra', ['aspirin|nsaid|ibuprofen'], ''),
          ],
        },
      ],
      pearl:
        'Valproate needs LFTs and FBC before starting and in the first 6 months; levels are not routine. Warn about liver failure, pancreatitis and bruising, and never stop it suddenly.',
    },
    {
      id: 'va_jme',
      indication: 'Juvenile myoclonic epilepsy, after two other drugs failed',
      difficulty: 3,
      tags: ['fertile', 'epilepsy'],
      patient: {
        name: 'Megan Price',
        age: 23,
        sex: 'female',
        setting: 'Epilepsy clinic',
        opening: 'I’ve read the warnings about valproate and pregnancy. Why are you giving it to me?',
      },
      summary:
        'Megan Price, 23. Juvenile myoclonic epilepsy: morning jerks and two tonic–clonic seizures this year despite levetiracetam (stopped for low mood and irritability) and lamotrigine (worsened her jerks). Two consultant neurologists have independently documented that there is no suitable alternative. She has a hormonal IUS, a negative pregnancy test today, and has had the risks explained. Weight 60 kg. LFTs and FBC normal. No known drug allergies.',
      answers: {
        va_ideas: 'I read that it causes birth defects. I want children one day.',
        va_pregnancy: 'I’ve got the coil. If I want a baby in a few years, what happens?',
        va_driving: 'I passed my test last year. So I can’t drive at all?',
        va_teachback:
          'Twice a day with food, never stop suddenly, keep the coil, pregnancy tests, a yearly review and form, no driving until I’m a year seizure-free, and if I think I’m pregnant I see you urgently without stopping it.',
      },
      concerns: [
        { itemId: 'va_pregnancy', text: 'I want children one day. What happens then?' },
        { itemId: 'va_driving', text: 'Can I still drive?' },
        { itemId: 'va_stop', text: 'If I get pregnant, should I just stop taking it?' },
      ],
      rx: [
        rxDrug('Sodium valproate (keep to one brand)', ['sodium valproate|valproate|epilim']),
        rxDose('300 mg', ['300 ?mg'], 'BNF: start 600 mg a day in divided doses.'),
        rxOral,
        rxFreq('Twice daily', TWICE, ''),
        r(
          'rx_titrate',
          'Increase by 150–300 mg every 3 days to response (usual maintenance 1–2 g a day)',
          'core',
          ['increase|titrat|every 3 days|maintenance'],
          'Lowest effective dose: risk to a pregnancy rises with dose.',
          undefined,
          'Prescription',
        ),
        r(
          'rx_ppp',
          'Pregnancy Prevention Programme: highly effective contraception, negative test, signed risk form',
          'core',
          ['prevention programme|\\bppp\\b|contracept|risk (acknowledgement )?form|pregnancy test'],
          'MHRA requirement for anyone who could become pregnant.',
          undefined,
          'Prescription',
        ),
      ],
      rxDistractors: [
        {
          label: 'Combined pill as her contraception',
          match: ['combined pill|\\bcocp\\b'],
          whyNot: 'The programme needs highly effective, user-independent contraception: her IUS, an implant or a copper coil.',
        },
        {
          label: 'Carbamazepine instead',
          match: ['carbamazepine'],
          whyNot: 'Carbamazepine can worsen myoclonic and absence seizures in juvenile myoclonic epilepsy.',
        },
        {
          label: 'Full dose of 1 g twice daily from the start',
          match: ['from (day 1|the start|day one)'],
          whyNot: 'Start low and increase every few days, aiming for the lowest effective dose.',
        },
      ],
      review: [
        {
          id: 'va-pregnant',
          label: 'Eighteen months later',
          prompt:
            'Eighteen months later her coil was expelled without her noticing, and she is 6 weeks pregnant. She has stopped no tablets yet and is very anxious. What do you do?',
          items: [
            r(
              'dont_stop',
              'Don’t stop valproate suddenly: uncontrolled seizures also harm her and the baby',
              'redflag',
              ['don t stop|do not stop|suddenly|abrupt|continue'],
              '',
            ),
            r(
              'urgent',
              'Urgent review this week with neurology and an obstetrician (joint epilepsy-pregnancy clinic)',
              'core',
              ['urgent|neurolog|obstetric|specialist|same week'],
              '',
            ),
            r('folic', 'Folic acid 5 mg daily', 'core', ['folic'], 'High dose with antiepileptics.'),
            r('scans', 'Detailed anomaly scans and fetal medicine input', 'core', ['scan|anomaly|fetal|ultrasound'], ''),
            r(
              'support',
              'Support her decision-making, and report to the UK Epilepsy and Pregnancy Register',
              'extra',
              ['register|support|decision|options|counsel'],
              '',
            ),
          ],
        },
      ],
      pearl:
        'Valproate in anyone who could become pregnant needs two specialists, highly effective contraception, pregnancy tests and an annual signed risk form. If pregnancy happens, don’t stop it suddenly: refer urgently.',
    },
  ],
};
