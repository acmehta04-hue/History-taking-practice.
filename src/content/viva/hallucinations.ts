import { r } from '../common';
import type { VivaQuestion } from '../types';

/**
 * Viva questions for the hallucinations and psychosis patients.
 * tier 1 recall · tier 2 explain why (+ examiner probe) · tier 3 data and what-ifs.
 * Verify against NICE CG178, CG100, CG115, CG192, NG97, the BNF and the
 * clozapine monitoring schemes before release.
 */
export const hallucinationsViva: Record<string, VivaQuestion[]> = {
  fep: [
    {
      id: 'fep-frs',
      tier: 1,
      prompt: 'What are Schneider’s first-rank symptoms?',
      items: [
        r(
          'voices',
          'Auditory hallucinations: third-person voices, running commentary, thought echo',
          'core',
          ['third person|commentary|thought echo|auditory|voices'],
          'Voices discussing the patient, or commenting on what they do.',
        ),
        r(
          'thought',
          'Thought interference: insertion, withdrawal, broadcasting',
          'core',
          ['insertion|withdrawal|broadcast|thought interference'],
          'Thoughts put in, taken out, or heard by others.',
        ),
        r(
          'passivity',
          'Passivity: actions, feelings or sensations controlled from outside',
          'core',
          ['passivity|control|made (actions|feelings)'],
          'Made acts, made feelings, somatic passivity.',
        ),
        r(
          'perception',
          'Delusional perception',
          'core',
          ['delusional perception'],
          'A normal perception given a sudden delusional meaning.',
        ),
      ],
    },
    {
      id: 'fep-early',
      tier: 2,
      prompt: 'Why refer to Early Intervention in Psychosis, and why does early treatment matter?',
      items: [
        r(
          'dup',
          'Shorter untreated psychosis means a better outcome',
          'core',
          ['untreated|duration|outcome|earl'],
          'Duration of untreated psychosis predicts recovery.',
        ),
        r(
          'package',
          'A full package: antipsychotic, CBT for psychosis, family intervention',
          'core',
          ['cbt|family|antipsychotic|package|psycholog'],
          'NICE CG178.',
        ),
        r(
          'physical',
          'Physical health monitoring, education and employment support',
          'extra',
          ['physical|education|employ|work'],
          'People with psychosis die 15–20 years earlier, mostly from physical illness.',
        ),
        r(
          'two_weeks',
          'Treatment should start within 2 weeks of referral',
          'extra',
          ['2 weeks|two weeks'],
          'The national access standard.',
        ),
      ],
      probe: {
        prompt: 'Which antipsychotic side effects will you warn him about?',
        items: [
          r(
            'metabolic',
            'Metabolic: weight gain, diabetes, high lipids',
            'core',
            ['weight|metabolic|diabet|lipid|cholesterol'],
            'Worst with olanzapine and clozapine.',
          ),
          r(
            'eps',
            'Movement: dystonia, parkinsonism, akathisia, tardive dyskinesia',
            'core',
            ['dystonia|parkinson|akathisia|tardive|extrapyramid|stiff|movement'],
            'Worst with typical antipsychotics such as haloperidol.',
          ),
          r(
            'prolactin',
            'Raised prolactin: sexual dysfunction, breast changes',
            'core',
            ['prolactin|sexual|gynaecomastia|galactorrh|breast'],
            'Common with risperidone and haloperidol.',
          ),
          r('sedation', 'Sedation', 'extra', ['sedat|sleepy|drows'], 'Olanzapine and quetiapine.'),
          r('qt', 'Long QT interval', 'extra', ['\\bqt\\b|arrhythm|heart rhythm'], 'Check an ECG when indicated.'),
          r('nms', 'Neuroleptic malignant syndrome (rare)', 'extra', ['neuroleptic malignant|\\bnms\\b'], 'Fever, rigidity, confusion.'),
        ],
      },
    },
    {
      id: 'fep-clozapine',
      tier: 3,
      prompt: 'Two years later. What next, and what monitoring does it need?',
      data: 'Trials: risperidone 6 mg daily for 8 weeks, then aripiprazole 20 mg daily for 8 weeks. Adherence confirmed. Still hearing voices daily.',
      items: [
        r(
          'trs',
          'Treatment-resistant schizophrenia: two adequate antipsychotic trials have failed',
          'core',
          ['treatment resistant|two (antipsychotic|trials|drugs)|resistant'],
          'Adequate dose and duration, with adherence checked.',
        ),
        r('clozapine', 'Clozapine', 'core', ['clozapine'], 'The only antipsychotic proven in treatment-resistant schizophrenia.'),
        r(
          'fbc',
          'FBC: weekly for 18 weeks, fortnightly to a year, then monthly',
          'core',
          ['\\bfbc\\b|blood count|neutro|agranulocyt|white cell'],
          'Agranulocytosis risk.',
        ),
        r(
          'myocarditis',
          'Myocarditis in the first 2 months: pulse, temperature, troponin and CRP',
          'core',
          ['myocarditis|troponin|cardiomyopath'],
          'Usually early in treatment.',
        ),
        r('constipation', 'Constipation: can cause fatal ileus', 'core', ['constipat|ileus|bowel'], 'Ask at every review.'),
        r('smoking', 'Smoking changes the level: stopping smoking raises it', 'extra', ['smok'], 'Tobacco smoke induces CYP1A2.'),
      ],
    },
  ],

  dts: [
    {
      id: 'aw-timeline',
      tier: 1,
      prompt: 'What is the timeline of alcohol withdrawal after the last drink?',
      items: [
        r(
          'early',
          'Tremor, sweating, anxiety and nausea from about 6–12 hours',
          'core',
          ['tremor|sweat|anxi|nause|6 ?(to|-) ?12|6 hours'],
          'Early withdrawal.',
        ),
        r(
          'hallucinosis',
          'Alcoholic hallucinosis from 12–24 hours',
          'extra',
          ['hallucinosis|12 ?(to|-) ?24'],
          'Hallucinations with a clear mind.',
        ),
        r('seizures', 'Seizures at 24–48 hours', 'core', ['seizure|fit|24 ?(to|-) ?48'], 'Usually generalised.'),
        r(
          'dts',
          'Delirium tremens at 48–72 hours',
          'core',
          ['delirium tremens|\\bdts?\\b|48 ?(to|-) ?72|72 hours'],
          'Confusion, hallucinations, autonomic overactivity.',
        ),
      ],
    },
    {
      id: 'aw-thiamine',
      tier: 2,
      prompt: 'Why give thiamine, and why before glucose?',
      items: [
        r(
          'wernicke',
          'Wernicke’s encephalopathy: confusion, ataxia, eye signs',
          'core',
          ['wernicke|ataxi|ophthalm|nystagm|confus'],
          'The full triad is often absent: treat on suspicion.',
        ),
        r(
          'deficiency',
          'Heavy drinkers are thiamine deficient',
          'core',
          ['deficien|malnutri|poor diet|absorb'],
          'Poor diet and poor absorption.',
        ),
        r(
          'glucose',
          'Glucose uses up the remaining thiamine and can precipitate Wernicke’s',
          'core',
          ['glucose|carbohydrate|use(s|d)? up|precipitat'],
          'Thiamine is a cofactor in glucose metabolism.',
        ),
        r(
          'korsakoff',
          'Untreated, it leads to Korsakoff’s syndrome: amnesia and confabulation',
          'extra',
          ['korsakoff|amnesi|confabul|memory'],
          'Often irreversible.',
        ),
      ],
      probe: {
        prompt: 'How do you prescribe it?',
        items: [
          r(
            'pabrinex',
            'IV Pabrinex at a treatment dose for several days (check the BNF)',
            'core',
            ['pabrinex|\\biv\\b|intravenous'],
            'Oral thiamine is poorly absorbed in heavy drinkers.',
          ),
          r('oral', 'Then oral thiamine', 'core', ['oral|tablet'], 'Continued long term in people who keep drinking.'),
          r(
            'anaphylaxis',
            'Have anaphylaxis treatment to hand',
            'extra',
            ['anaphyla|allerg|adrenaline'],
            'Rare, but reported with IV preparations.',
          ),
        ],
      },
    },
    {
      id: 'aw-bloods',
      tier: 3,
      prompt: 'Interpret his bloods.',
      data: 'MCV 106 fL · platelets 92 ×10⁹/L · GGT 412 U/L · ALT 88 U/L · bilirubin 31 µmol/L · magnesium 0.52 mmol/L (0.7–1.0) · phosphate 0.58 mmol/L (0.8–1.5) · INR 1.2',
      items: [
        r(
          'macro',
          'Macrocytosis and low platelets: alcohol toxicity to the marrow',
          'core',
          ['macrocyt|\\bmcv\\b|platelet|thrombocytopen|marrow'],
          'Low platelets may also mean hypersplenism from liver disease.',
        ),
        r(
          'ggt',
          'Raised GGT and ALT: alcohol-related liver injury',
          'core',
          ['\\bggt\\b|\\balt\\b|liver'],
          'GGT is the most sensitive marker.',
        ),
        r('mg_po4', 'Low magnesium and phosphate: replace them', 'core', ['magnes|phosph|replace'], 'Both worsen withdrawal and seizures.'),
        r('refeeding', 'Refeeding risk when he starts eating', 'extra', ['refeed'], 'Phosphate can fall further.'),
        r(
          'synthetic',
          'INR near normal: liver synthetic function is preserved for now',
          'extra',
          ['\\binr\\b|synthetic|clott'],
          'A raised INR and low albumin would suggest cirrhosis.',
        ),
      ],
    },
  ],

  postpartum: [
    {
      id: 'pp-risk',
      tier: 1,
      prompt: 'Who is at highest risk of postpartum psychosis?',
      items: [
        r(
          'bipolar',
          'Bipolar disorder, especially after stopping a mood stabiliser',
          'core',
          ['bipolar|mood stabil|lithium'],
          'The strongest risk factor.',
        ),
        r('previous', 'Previous postpartum psychosis', 'core', ['previous|before|past'], 'About half have it again after a later birth.'),
        r(
          'family',
          'Family history in a mother or sister',
          'core',
          ['family|mother|sister|relative'],
          'Especially of postpartum psychosis.',
        ),
        r('first', 'First baby', 'extra', ['first (baby|pregnan|birth)|primip'], 'Most cases follow a first birth.'),
      ],
    },
    {
      id: 'pp-emergency',
      tier: 2,
      prompt: 'Why is postpartum psychosis a psychiatric emergency?',
      items: [
        r('rapid', 'It deteriorates within hours', 'core', ['rapid|hours|quick|fast|deteriorat'], 'Onset is often abrupt.'),
        r(
          'suicide',
          'Suicide risk: a leading cause of maternal death in the year after birth',
          'core',
          ['suicid|maternal death'],
          'MBRRACE-UK reports.',
        ),
        r(
          'baby',
          'Risk to the baby: neglect, or harm driven by delusions',
          'core',
          ['baby|infant|infanticide|neglect'],
          'Delusions often involve the baby.',
        ),
        r(
          'organic',
          'Confusion means physical causes must be excluded',
          'extra',
          ['confus|organic|physical|infect'],
          'Infection, thyroid, venous sinus thrombosis.',
        ),
      ],
      probe: {
        prompt: 'Her husband asks whether she can keep breastfeeding. How do you approach it?',
        items: [
          r(
            'depends',
            'It depends on the medicine: decide with the perinatal team and pharmacist',
            'core',
            ['depend|perinatal|pharmac|specialist|medicine'],
            'Risks and benefits for both of them.',
          ),
          r(
            'lithium',
            'Lithium is generally avoided in breastfeeding',
            'core',
            ['lithium'],
            'It passes into breast milk in significant amounts.',
          ),
          r(
            'sleep',
            'Protect her sleep: her husband does night feeds',
            'core',
            ['sleep|night|partner|husband|bottle'],
            'Sleep loss drives relapse.',
          ),
          r(
            'choice',
            'Respect her choice once she is well enough',
            'extra',
            ['choice|prefer|wish'],
            'Breastfeeding matters to many mothers.',
          ),
        ],
      },
    },
    {
      id: 'pp-future',
      tier: 3,
      prompt: 'A year later she is well and planning another pregnancy. What do you advise?',
      items: [
        r(
          'recurrence',
          'High risk of recurrence, around 1 in 2',
          'core',
          ['recurr|half|50|1 in 2|high risk'],
          'Higher still with bipolar disorder.',
        ),
        r(
          'preconception',
          'Pre-conception referral to perinatal psychiatry',
          'core',
          ['pre ?concept|perinatal|refer|before (she )?gets? pregnant|planning'],
          'Before she stops contraception.',
        ),
        r(
          'medication',
          'A medication plan for pregnancy and after birth; no valproate',
          'core',
          ['medic|lithium|valpro|plan'],
          'Valproate is contraindicated; lithium needs specialist planning.',
        ),
        r(
          'birth_plan',
          'A written plan for the birth and first weeks: early review, protect sleep',
          'extra',
          ['written|birth plan|early|sleep|review'],
          'Shared with maternity, the GP and the health visitor.',
        ),
      ],
    },
  ],

  dlb: [
    {
      id: 'dlb-core',
      tier: 1,
      prompt: 'What are the core clinical features of dementia with Lewy bodies?',
      items: [
        r('fluctuation', 'Fluctuating cognition and attention', 'core', ['fluctuat|attention'], 'Hour to hour, or day to day.'),
        r(
          'hallucinations',
          'Recurrent, well-formed visual hallucinations',
          'core',
          ['visual hallucin|hallucin|see(ing)? (people|children|animals)'],
          'Often people or animals, not distressing.',
        ),
        r('rbd', 'REM sleep behaviour disorder', 'core', ['rem|sleep|dream'], 'Acting out dreams; can precede dementia by years.'),
        r('parkinsonism', 'Parkinsonism', 'core', ['parkinson|rigid|bradykines|shuffl|tremor'], 'Rigidity and slowness more than tremor.'),
        r(
          'supportive',
          'Supportive: severe neuroleptic sensitivity, falls, autonomic problems',
          'extra',
          ['neuroleptic|fall|autonom|faint|postural'],
          'Consensus criteria (McKeith 2017).',
        ),
      ],
    },
    {
      id: 'dlb-one-year',
      tier: 2,
      prompt: 'How do you tell dementia with Lewy bodies from Parkinson’s disease dementia?',
      items: [
        r(
          'rule',
          'The 1-year rule: dementia before or within a year of parkinsonism means DLB',
          'core',
          ['1 year|one year|within a year|before'],
          'Parkinsonism for over a year before dementia means Parkinson’s disease dementia.',
        ),
        r(
          'same',
          'They share the same Lewy body pathology',
          'extra',
          ['spectrum|same|lewy|alpha ?synuclein'],
          'The rule is a clinical convention.',
        ),
      ],
      probe: {
        prompt: 'Why is haloperidol dangerous for him?',
        items: [
          r(
            'sensitivity',
            'Severe neuroleptic sensitivity: rigidity, immobility and falls',
            'core',
            ['sensitiv|rigid|stiff|immobil|fall'],
            'From the loss of dopamine neurons.',
          ),
          r('fatal', 'Can be fatal', 'core', ['fatal|death|die|mortal'], 'Reactions resemble NMS.'),
          r(
            'alternative',
            'If an antipsychotic is unavoidable: specialist advice, lowest dose (e.g. quetiapine)',
            'extra',
            ['specialist|quetiapine|clozapine|lowest'],
            'Only for severe distress.',
          ),
        ],
      },
    },
    {
      id: 'dlb-ecg',
      tier: 3,
      prompt: 'Before starting donepezil, his ECG is done. What does it show, and what do you do?',
      data: 'Pulse 52 · sinus rhythm · PR interval 230 ms · QRS normal · takes amlodipine 5 mg',
      items: [
        r(
          'findings',
          'Sinus bradycardia with first-degree heart block',
          'core',
          ['brady|first degree|heart block|\\bpr\\b'],
          'PR over 200 ms.',
        ),
        r(
          'risk',
          'Cholinesterase inhibitors slow the heart further: syncope, falls, heart block',
          'core',
          ['slow|syncope|faint|fall|vagal|cholinergic'],
          'They increase vagal tone.',
        ),
        r(
          'caution',
          'Use with caution: seek cardiology or specialist advice first',
          'core',
          ['caution|cardiolog|specialist|advice'],
          'Not an absolute contraindication.',
        ),
        r(
          'review',
          'Review other rate-slowing drugs (e.g. beta-blockers)',
          'extra',
          ['beta ?blocker|rate|other drugs|review'],
          'Amlodipine doesn’t slow the heart; beta-blockers and some calcium blockers do.',
        ),
      ],
    },
  ],
};
