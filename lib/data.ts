// Oil Testing Methods Data
// All procedures and formulas extracted from info.txt

export interface TestingMethod {
  id: string;
  slug: string;
  title: string;
  category: 'chemical' | 'physical' | 'quality' | 'safety';
  description: {
    simple: string;
    technical: string;
  };
  purpose: string;
  procedure: string[];
  applications?: string[];
  advantages?: string[];
  disadvantages?: string[];
  range?: string;
  formula?: {
    expression: string;
    variables: { name: string; description: string }[];
  };
}

export interface Formula {
  id: string;
  name: string;
  category: string;
  expression: string;
  variables: { name: string; description: string }[];
  example?: {
    description: string;
    calculation: string;
    result: string;
  };
}

export const testingMethods: TestingMethod[] = [
  {
    id: '1',
    slug: 'parainsidine-value',
    title: 'Parainsidine Value Test',
    category: 'chemical',
    description: {
      simple: 'A test to check oil rancidity by measuring secondary oxidation products.',
      technical: 'The parainsidine value test measures the concentration of p-anisidine compounds formed during oil oxidation. This test is specifically used to detect aldehydes and ketones produced during the secondary stage of lipid oxidation.',
    },
    purpose: 'Purpose of this test is to check rancidity. 3 methods for rancidity check: Peroxide value, Rancidity, Parainsidine',
    procedure: [
      'First we weight of Parainsidine 0.25g which is in form of solid then we add acetic acid to complete 25ml flask.',
      'Now we weight of oil sample 0.4 to 0.5 range and then add isooctane to complete 25 ml in flask',
      'In first tube take isooctane solvent of 5ml and check absorbance noted it.',
      'Take 5ml of solution (isooctane+oil sample) in test tube and check absorbance through spectrophotometer.',
      'Now we add Parainsidine solution 1ml into isooctane and oil sample solution in tube and check absorbance',
      'Calculate Parainsidine value using formula.',
    ],
    applications: [
      'Quality control of edible oils',
      'Monitoring oil freshness',
      'Detecting oxidized oils in food products',
    ],
    advantages: [
      'Sensitive to secondary oxidation products',
      'Complements peroxide value testing',
      'Quick results',
    ],
    disadvantages: [
      'Requires spectrophotometer',
      'Chemical reagents needed',
    ],
  },
  {
    id: '2',
    slug: 'peroxide-value',
    title: 'Peroxide Value (PV) Test',
    category: 'chemical',
    description: {
      simple: 'Measures the primary oxidation products in oil to determine freshness.',
      technical: 'Peroxide value measures the amount of peroxides formed during the initial stages of lipid oxidation. It is expressed in milliequivalents of active oxygen per kilogram of sample.',
    },
    purpose: 'To measure primary oxidation in oils. Crude oil PV is 2 to 5, Bleach oil around 0.8, Deodorizer around 0.4 to 0.5. At 12 PV oil will rancid. Cooking oil PV =10, Banaspati PV=5',
    procedure: [
      'Weight oil sample of 5ml in flask',
      'Now add 20ml acetic acid +chloroform solution with 3:2 ratio',
      'In this step we add potassium iodide in minor quantity',
      'And put into cabinet for 1 minute',
      'After put off, Then take 30 ml distilled water in flask',
      'Add starch indicator few drop in crude oil dark blackish appear and titrate by sodium thiosulphite and yellow original colour black will disappear',
      'In bleach oil light blackish and white colour will come and in deodorizer very light blackish and black ish to white will come',
      'Last step titrate with sodium sulphate',
    ],
    applications: [
      'Quality assessment of crude oil',
      'Monitoring bleaching efficiency',
      'Deodorization process control',
      'Shelf life determination',
    ],
    advantages: [
      'Standard method for oxidation detection',
      'Simple procedure',
      'Widely accepted',
    ],
    disadvantages: [
      'Only measures primary oxidation',
      'Peroxides can decompose during storage',
    ],
    formula: {
      expression: 'PV = (V × 0.005 × 1000) / Weight of sample',
      variables: [
        { name: 'V', description: 'Volume consumption in burette (ml)' },
        { name: '0.005', description: 'Concentration of thiosulphate' },
        { name: 'Weight of sample', description: 'Weight of oil sample (g)' },
      ],
    },
    range: 'Crude oil: 2-5, Bleach oil: 0.8, Deodorizer: 0.4-0.5, Cooking oil: 10, Banaspati: 5, Rancid: 12+',
  },
  {
    id: '3',
    slug: 'total-fatty-matter',
    title: 'Total Fatty Matter (TFM) Test',
    category: 'chemical',
    description: {
      simple: 'Determines the amount of fatty matter present in by-products.',
      technical: 'Total Fatty Matter test quantifies the fatty acid content in by-products through acid hydrolysis and solvent extraction followed by gravimetric determination.',
    },
    purpose: 'To determine the percentage of fatty matter in by-products',
    procedure: [
      'Take 10 to 11 gm of by product sample',
      'Then heat sample at boiling temperature',
      'Now cool down sample and add few drop of methyl orange indicator',
      'Take into stand in conical separator',
      'Add sulphuric acid till change color yellow to orange/red',
      'Wash with filter petrol 50 ml and separate in conical flask two layer will form.',
      'Top layer is desired by product after separated our 1st wash complete',
      'Now we heat bottom layer product again normally 60°C around',
      'And then we again wash process repeat total 3 times',
      'Now we add brine solution (Salt 5% and water) in top layer in this time brine solution filter it',
      'Then we wash through distilled water 2 times',
      'Now we filter top layer product which include only fatty matter and petrol',
      'Through hot water separator we remove petrol in other side and separate fatty acid other side',
      'Some petrol still remaining we check petrol with the help of smell',
      'Last step is drying for two hours in hot air drying.',
      'Now calculate the weight and check percentage of fatty matter',
    ],
    applications: [
      'By-product utilization assessment',
      'Recovery process optimization',
      'Waste management',
    ],
  },
  {
    id: '4',
    slug: 'refractive-index',
    title: 'Refractive Index Test',
    category: 'physical',
    description: {
      simple: 'Measures how light bends when passing through oil to identify purity.',
      technical: 'Refractive index is the ratio of the speed of light in vacuum to its speed in the oil sample. It is a characteristic property used for oil identification and purity assessment.',
    },
    purpose: 'To identify oil type and check purity. Range of different oil around 1.5 to 1.8',
    procedure: [
      'Heat the sample till smoke will come',
      'And cool down 40 to 42 °C',
      'Take 1 to 2 drop of sample in refractometer',
      'Check reading',
    ],
    applications: [
      'Oil identification',
      'Purity verification',
      'Quality control',
    ],
    range: 'Different oils: 1.5 to 1.8',
  },
  {
    id: '5',
    slug: 'iodine-value',
    title: 'Iodine Value (IV) Test',
    category: 'chemical',
    description: {
      simple: 'Measures the unsaturation level in oils to identify oil type.',
      technical: 'Iodine value is the measure of unsaturation of fatty acids, expressed as the number of centigrams of iodine absorbed per gram of sample. Higher IV indicates more unsaturated bonds.',
    },
    purpose: 'The purpose of this test is to identify the sample oil type. IV range of ghee is 5 while oil is 10',
    procedure: [
      'Take sample upto 0.264 for oil and 0.5288 for olein rbd. And Other IV range given in iocs method',
      'Take potassium dichromate in oven for 30min for moisture free after that standardization',
      'Take 20ml chloroform and add 25ml wijs solution',
      'Now add 20ml potassium iodide in top side of the flask then put in dark for 30min.',
      'Add 30ml distilled water',
      'In last step titrate with sodium thiosulphite.',
      'Stop titrate when yellowish appear add starch',
    ],
    applications: [
      'Oil type identification',
      'Unsaturation measurement',
      'Quality grading',
    ],
    formula: {
      expression: 'IV = ((Blank - Burette Reading) × 12.69 × 0.1) / Sample Weight',
      variables: [
        { name: 'Blank', description: 'Blank titration reading (ml)' },
        { name: 'Burette Reading', description: 'Sample titration reading (ml)' },
        { name: '12.69', description: 'Constant factor' },
        { name: '0.1', description: 'Concentration of sodium thiosulfate' },
        { name: 'Sample Weight', description: 'Weight of oil sample (g)' },
      ],
    },
  },
  {
    id: '6',
    slug: 'tbhq-detection',
    title: 'TBHQ Detection Test',
    category: 'quality',
    description: {
      simple: 'Detects the presence of TBHQ antioxidant in oil.',
      technical: 'TBHQ (Tertiary Butylhydroquinone) detection test identifies the presence of this synthetic antioxidant through a colorimetric reaction with methyl amine.',
    },
    purpose: 'To detect presence of antioxidant TBHQ in oil samples',
    procedure: [
      'Take 5 gm sample',
      'Add 10 ml methanol',
      'Add 5 ml methyl amine (2.5% in distilled water)',
      'Add 5 ml distilled water',
      'If pink color appeared its mean TBHQ is present',
    ],
    applications: [
      'Antioxidant verification',
      'Quality control',
      'Regulatory compliance',
    ],
  },
  {
    id: '7',
    slug: 'rancidity-test',
    title: 'Rancidity Test',
    category: 'quality',
    description: {
      simple: 'Quick test to determine if oil has become rancid.',
      technical: 'Rancidity test detects the presence of aldehydes and ketones formed during oil oxidation through a color reaction with phloroglucinol.',
    },
    purpose: 'To check if oil sample is rancid',
    procedure: [
      'Weight of sample 5 gram in tube',
      'Take 5 ml HCL',
      'Take 10 ml phloroglucinol solution (0.1% in ethyl ether)',
      'Shake and check red color show sample is rancid',
    ],
    applications: [
      'Quick quality assessment',
      'Storage condition monitoring',
      'Shelf life determination',
    ],
  },
  {
    id: '8',
    slug: 'acidity-as-h2so4',
    title: 'Acidity as H2SO4 Test',
    category: 'chemical',
    description: {
      simple: 'Measures the acid content in oil expressed as sulfuric acid.',
      technical: 'Acidity determination through titration with sodium hydroxide, expressed as percentage of sulfuric acid equivalent.',
    },
    purpose: 'To determine acidity content in oil samples',
    procedure: [
      'Take 4 to 5 gram sample',
      'Then make up in 100 ml volumetric flask with distilled water',
      'Now take 10 ml from this make up solution in flask',
      'Add few drop phenolphthalein',
      'Then titrate with NaOH',
    ],
    formula: {
      expression: 'Acidity as H2SO4 = (Volume of NaOH × 49 × 100 × 100) / (10 × Sample Weight × 1000)',
      variables: [
        { name: 'Volume of NaOH', description: 'Volume of NaOH consumed in titration (ml)' },
        { name: '49', description: 'Equivalent weight of H2SO4' },
        { name: 'Sample Weight', description: 'Weight of sample (g)' },
      ],
    },
  },
  {
    id: '9',
    slug: 'neutral-oil',
    title: 'Neutral Oil Test',
    category: 'chemical',
    description: {
      simple: 'Determines neutral oil content through solvent extraction.',
      technical: 'Neutral oil test involves extraction and purification of neutral oil components through multiple solvent washes and distillation.',
    },
    purpose: 'To determine neutral oil content',
    procedure: [
      'Take 90 gm sample',
      'Add two three drop phenolphthalein',
      'Add metholic KOH 30% (KOH in methanol both 50%)',
      'Now add 50 ml hexane',
      'Shake well and after some time two layer are formed.',
      'Remove the lower layer',
      'Add again 50 ml hexane and repeat the above step.',
      'Then again add 50 ml hexane.',
      'Now make 5% brine solution 50 ml and add then shake two layer are formed remove the lower layer.',
      'Now take 50 ml distilled water and give temperature upto 100 centigrade and add in the conical flask mix well and remove the lower layer.',
      'Repeat the above step again.',
      'Now take flat bottom flask and note its weight.',
      'Finally collect this in the flat bottom flask.',
      'Finally distillation occur.',
    ],
  },
  {
    id: '10',
    slug: 'sfi-test',
    title: 'SFI (Solid Fat Index) Test',
    category: 'physical',
    description: {
      simple: 'Measures the solid fat content at different temperatures.',
      technical: 'Solid Fat Index determines the percentage of solid fat present in a fat sample at various temperatures, indicating melting behavior and texture properties.',
    },
    purpose: 'To measure solid fat content and melting characteristics',
    procedure: [
      'Prepare sample at specified temperatures',
      'Measure dilatation at 20°C, 30°C, 40°C, and 60°C',
      'Calculate SFI using formula',
    ],
    formula: {
      expression: 'SFI = ((D60 - D20) × 25 / Sample Weight) - (852 / 27.8)',
      variables: [
        { name: 'D60', description: 'Dilatation reading at 60°C' },
        { name: 'D20', description: 'Dilatation reading at 20°C' },
        { name: 'Sample Weight', description: 'Weight of sample (g)' },
      ],
    },
    range: 'For 20°C: -852, For 30°C: -642, For 40°C: -430',
  },
  {
    id: '11',
    slug: 'phosphatide-long-method',
    title: 'Phosphatide Test (Long Method)',
    category: 'chemical',
    description: {
      simple: 'Determines phosphatide content through ashing and colorimetric analysis.',
      technical: 'Phosphatide determination through dry ashing at high temperature followed by acid digestion and colorimetric measurement using sodium molybdate and hydrazinium sulphate.',
    },
    purpose: 'To determine phosphatide/phosphorus content in oil',
    procedure: [
      'Take sample and moisture free',
      'Then take weight 3g to 3.5 g in crucible',
      'Then tare and add 0.5 g zinc oxide in crucible',
      'Now put crucible in hot plate and make it into carbonyl form',
      'Then close hot plate',
      'Now we go to heat room at 600°C furnace for 4 hour',
      'Take out from furnace',
      'Add 5 ml distilled water',
      'Now add 5 ml HCl',
      'Now put on hot plate for 5 minutes',
      'Then filter with filter paper and keep in 100 ml volumetric flask',
      'Now make potassium hydroxide 50% in distilled water',
      'Add KOH solution till colourless to milky white',
      'Then add HCl conc drop by drop until colourless again',
      'Take 10 ml sample in 50 ml flask',
      'Add Sodium Molybdate 2 ml',
      'Add Hydrazinium sulphate 8 ml',
      'Prepare blank and standard solutions',
    ],
    applications: [
      'Degumming efficiency',
      'Oil refining monitoring',
      'Quality control',
    ],
  },
  {
    id: '12',
    slug: 'phosphatide-simple-method',
    title: 'Phosphatide Test (Simple Method)',
    category: 'chemical',
    description: {
      simple: 'Quick method to determine phosphatide content using acetone extraction.',
      technical: 'Simplified phosphatide determination through acetone extraction and EDTA titration.',
    },
    purpose: 'Quick determination of phosphatide content',
    procedure: [
      'Take 10 gram sample (oil)',
      'Add 30 ml acetone in conical flask',
      'Then heat 5 min at medium temperature (take care sample not boil because acetone is volatile)',
      'Put sample on heater and remove when boil starts, repeat it 5 minutes',
      '15 min cool in refrigerator',
      'Then add solochrome black T',
      'And also add ammonia buffer',
      'Now titrate with EDTA 0.1N',
      'Greenish appear just stop (or color change light blue to purple) or any other color change stop titrate',
    ],
    formula: {
      expression: 'Phosphatide = (B.R × 0.01 × 0.0313 × 1000000) / Sample Weight',
      variables: [
        { name: 'B.R', description: 'Burette Reading (ml)' },
        { name: '0.01', description: 'Normality of EDTA' },
        { name: '0.0313', description: 'Conversion factor' },
        { name: 'Sample Weight', description: 'Weight of sample (g)' },
      ],
    },
  },
  {
    id: '13',
    slug: 'cold-test',
    title: 'Cold Test',
    category: 'physical',
    description: {
      simple: 'Tests oil resistance to crystallization at low temperatures.',
      technical: 'Cold test measures the resistance of oil to crystallization at low temperatures, commonly used as an index of winterizing quality.',
    },
    purpose: 'Cold test measures the resistance of the sample to crystallization and commonly used as an index of winterizing',
    procedure: [
      'Heat the sample 130°C of oil and then filter (with the help of filter paper) in test tube.',
      'Then put into small pieces of ice',
      'Check after 30 minutes every time till 2 hours',
      'Oil will clear and not freeze or check haziness',
    ],
    applications: [
      'Winterizing assessment',
      'Salad oil quality',
      'Low temperature stability',
    ],
  },
  {
    id: '14',
    slug: 'wax-test',
    title: 'Wax Test',
    category: 'physical',
    description: {
      simple: 'Determines wax content in oil through acetone precipitation.',
      technical: 'Wax test quantifies wax content through acetone solubility and low temperature precipitation.',
    },
    purpose: 'To determine wax content in oil',
    procedure: [
      'Heat the sample of oil 130°C and then filter (with the help of filter paper) in cylinder total sample 25ml',
      'Then add 25 ml acetone and mix',
      'Then put into small pieces of ice for 20 min',
      'And check dot on paper is visible',
    ],
    applications: [
      'Oil refining monitoring',
      'Dewaxing efficiency',
      'Quality grading',
    ],
  },
  {
    id: '15',
    slug: 'vitamin-test',
    title: 'Vitamin Test (After Deodorizer)',
    category: 'quality',
    description: {
      simple: 'Detects vitamin presence in deodorized oil.',
      technical: 'Vitamin detection test using antimony trichloride reagent which produces a blue color reaction with vitamins.',
    },
    purpose: 'To check vitamin content after deodorization',
    procedure: [
      'Take antimony trichloride few ml in test tube',
      'Add 1 to 2 drop of oil sample',
      'Check if blue color appear so vitamin is positive means present',
      'Note if light blue color mean vitamin quantity is less',
    ],
    applications: [
      'Vitamin retention monitoring',
      'Deodorization efficiency',
      'Nutritional quality',
    ],
  },
  {
    id: '16',
    slug: 'cloud-point',
    title: 'Cloud Point Test',
    category: 'physical',
    description: {
      simple: 'Determines temperature at which oil crystals begin to form.',
      technical: 'Cloud point is the temperature at which crystal formation begins or first stage of crystallization occurs in oil.',
    },
    purpose: 'To determine cloud point temperature',
    procedure: [
      'Heat sample 70°C',
      'Add sample till mark',
      'Take beaker 500 ml with ice and water',
      'Check temperature with help of thermometer',
      'Check thermometer bulb not visible and note down reading',
    ],
    applications: [
      'Cold flow properties',
      'Winter oil assessment',
      'Storage condition determination',
    ],
  },
  {
    id: '17',
    slug: 'purity-check',
    title: 'Purity Check Test',
    category: 'quality',
    description: {
      simple: 'Determines percentage purity of phosphorous acid.',
      technical: 'Purity determination through titration with standardized NaOH solution.',
    },
    purpose: 'To check purity percentage',
    procedure: [
      'Take 1 gram phosphorous acid (liquid) in 250 ml flask',
      'Add distilled water till 250 ml mark mixed properly',
      'Take 10 ml from these 250 ml in new flask',
      'Add indicator phenolphthalein in flask 5 to 6 drop',
      'Now titrate with NaOH (0.05N)',
      'Note reading and use formula',
    ],
    formula: {
      expression: 'Purity % = (Burette Reading × Normality of NaOH × Eq.Wt of sample (49) × 100) / (1000 × 10 × Sample Weight)',
      variables: [
        { name: 'Burette Reading', description: 'Volume of NaOH consumed (ml)' },
        { name: 'Normality of NaOH', description: 'Normality of NaOH solution' },
        { name: '49', description: 'Equivalent weight of phosphoric acid' },
        { name: 'Sample Weight', description: 'Weight of sample (g)' },
      ],
    },
  },
  {
    id: '18',
    slug: 'nickle-test',
    title: 'Nickel Test',
    category: 'chemical',
    description: {
      simple: 'Detects and measures nickel content in oil.',
      technical: 'Nickel determination through acid digestion and spectrophotometric analysis using dimethylglyoxime reagent.',
    },
    purpose: 'To determine nickel content in oil samples',
    procedure: [
      'Take 5 to 10 ml distilled water',
      'Add 5 ml concentrated H2SO4',
      'Then heat 5 to 10 min',
      'Then filter in 100 ml closed flasks (carefully because of H2SO4 conc)',
      'And add water in filter paper (aim to rinse)',
      'Now filter complete add H2SO4 in small quantity just clear sample',
      'Now take beaker make 50% KOH (Take 10 gram KOH and 10 gram water)',
      'Add H2SO4 few drop in beaker',
      'Take 1 ml bromine water in all (F, G, blank and std)',
      'Add dimethylglyoxime',
      'In standard add ammonium nickel sulphate and finally water to make pink color',
      'Last step check absorbance in spectrophotometer at 445nm',
    ],
    applications: [
      'Catalyst residue detection',
      'Hydrogenation monitoring',
      'Quality control',
    ],
  },
  {
    id: '19',
    slug: 'chloride-boiler-water',
    title: 'Chloride Test for Boiler Water',
    category: 'safety',
    description: {
      simple: 'Measures chloride content in boiler water.',
      technical: 'Chloride determination in boiler water using mercuric nitrate titration with diphenylcarbazone indicator.',
    },
    purpose: 'To check chloride content in boiler water',
    procedure: [
      'Using chloride kit',
      'Take sample of 50 ml water (in kit small beaker marked)',
      'Add few drop of Diphenyl Carbonzone till purple color come',
      'Now add nitric acid till yellowish shade',
      'Yellowish color with nitric acid',
      'Mercuric nitrate solution take from syringe, note empty part reading',
      'Reading in 0.1 means 0.40 mean 40',
      'Factor is 100',
    ],
    applications: [
      'Boiler water quality',
      'Corrosion prevention',
      'Water treatment monitoring',
    ],
  },
  {
    id: '20',
    slug: 'hardness-test',
    title: 'Hardness Test',
    category: 'chemical',
    description: {
      simple: 'Measures calcium and magnesium salt concentration in water.',
      technical: 'Hardness is measured by calcium and magnesium salt concentration through EDTA titration with solochrome black T indicator.',
    },
    purpose: 'To measure water hardness',
    procedure: [
      'Take 50 ml sample',
      'Add solochrome black T with salt powder and Ammonia buffer',
      'Then titrate with EDTA',
    ],
    formula: {
      expression: 'Hardness = Reading × 20',
      variables: [
        { name: 'Reading', description: 'Burette reading of EDTA (ml)' },
        { name: '20', description: 'Conversion factor' },
      ],
    },
    applications: [
      'Water quality assessment',
      'Softener efficiency',
      'Boiler feed water monitoring',
    ],
  },
  {
    id: '21',
    slug: 'alkalinity-test',
    title: 'Alkalinity Test',
    category: 'chemical',
    description: {
      simple: 'Measures alkaline content in water samples.',
      technical: 'Alkalinity determination through titration with HCl using phenolphthalein and methyl orange indicators.',
    },
    purpose: 'To determine caustic and total alkalinity in water',
    procedure: [
      'Take 20 ml water in measuring cylinder',
      'Add phenolphthalein',
      'Then titrate, note reading',
      'Now add methyl orange',
      'Again titrate, note reading',
    ],
    formula: {
      expression: 'Caustic Alkalinity = (B.R × 0.1 × 40 × 10^6) / (1000 × Sample Weight)',
      variables: [
        { name: 'B.R', description: 'Burette Reading (ml)' },
        { name: '0.1', description: 'Normality of HCl' },
        { name: '40', description: 'Equivalent weight factor' },
        { name: 'Sample Weight', description: 'Weight of sample (g)' },
      ],
    },
    applications: [
      'Boiler water monitoring',
      'Water treatment',
      'pH control',
    ],
  },
  {
    id: '22',
    slug: 'chek-chroma-3',
    title: 'Chroma 3 Vitamin Test',
    category: 'quality',
    description: {
      simple: 'Automated vitamin quantification using Chroma 3 apparatus.',
      technical: 'Four-step automated vitamin testing with Chroma 3 device: blank measurements, sample injection, reaction & measurements, and results display.',
    },
    purpose: 'To measure vitamin quantity with Chroma 3 apparatus',
    procedure: [
      'Make sure battery fully charged',
      'Device control mode - Use arrow key go to sample mode',
      'Remove metal cap from measurements chamber',
      'Pressing green measurements button',
      'Display show insert blank',
      'Take a new reagents vial and place it in the measurements chamber',
      'Make sure do not touch glass vial just hold from top',
      'Press green button display will show prepare for measurements',
      'Use same vial to inject sample',
      'Mixing well sample oil',
      'Take 0.3ml with the help of syringe without needle',
      'Now put needle at 0.1 ml and put into vial',
      'Put syringe between vial and drop oil to wall of vial',
      'Oil will form top layer',
      'Do not drop oil directly from syringe',
      'Display show prepare for measurements',
      'Press green button for start measurements',
      'Display indicate mixed sample at Zero',
      'Now mix vial 2 times and immediately insert',
      'Measurements will take 30 seconds',
    ],
    applications: [
      'Vitamin A quantification',
      'Fortification monitoring',
      'Quality control',
    ],
  },
];

export const formulas: Formula[] = [
  {
    id: 'f1',
    name: 'Peroxide Value Formula',
    category: 'Oxidation Tests',
    expression: 'PV = (V × 0.005 × 1000) / W',
    variables: [
      { name: 'V', description: 'Volume of sodium thiosulphate consumed (ml)' },
      { name: '0.005', description: 'Concentration of thiosulphate' },
      { name: 'W', description: 'Weight of sample (g)' },
    ],
    example: {
      description: 'If V = 2.5 ml and W = 5g',
      calculation: 'PV = (2.5 × 0.005 × 1000) / 5 = 12.5 / 5 = 2.5 meq/kg',
      result: 'Peroxide Value = 2.5 meq/kg',
    },
  },
  {
    id: 'f2',
    name: 'Iodine Value Formula',
    category: 'Chemical Tests',
    expression: 'IV = ((Blank - Sample) × 12.69 × N) / W',
    variables: [
      { name: 'Blank', description: 'Blank titration reading (ml)' },
      { name: 'Sample', description: 'Sample titration reading (ml)' },
      { name: '12.69', description: 'Atomic weight factor for iodine' },
      { name: 'N', description: 'Normality of sodium thiosulphate (0.1)' },
      { name: 'W', description: 'Weight of sample (g)' },
    ],
    example: {
      description: 'If Blank = 25 ml, Sample = 15 ml, W = 0.2644g',
      calculation: 'IV = ((25 - 15) × 12.69 × 0.1) / 0.2644 = 12.69 / 0.2644 = 48.0',
      result: 'Iodine Value = 48.0 g I2/100g',
    },
  },
  {
    id: 'f3',
    name: 'Acidity as H2SO4 Formula',
    category: 'Chemical Tests',
    expression: 'Acidity % = (V × 49 × 100 × 100) / (10 × W × 1000)',
    variables: [
      { name: 'V', description: 'Volume of NaOH consumed (ml)' },
      { name: '49', description: 'Equivalent weight of H2SO4' },
      { name: 'W', description: 'Sample weight (g)' },
    ],
    example: {
      description: 'If V = 5 ml and W = 5g',
      calculation: 'Acidity = (5 × 49 × 100 × 100) / (10 × 5 × 1000) = 2450000 / 50000 = 49%',
      result: 'Acidity as H2SO4 = 49%',
    },
  },
  {
    id: 'f4',
    name: 'SFI Formula',
    category: 'Physical Tests',
    expression: 'SFI = ((D60 - D20) × 25 / W) - (852 / 27.8)',
    variables: [
      { name: 'D60', description: 'Dilatation at 60°C' },
      { name: 'D20', description: 'Dilatation at 20°C' },
      { name: 'W', description: 'Sample weight (g)' },
    ],
  },
  {
    id: 'f5',
    name: 'Phosphatide (Simple Method) Formula',
    category: 'Chemical Tests',
    expression: 'Phosphatide = (B.R × 0.01 × 0.0313 × 1000000) / W',
    variables: [
      { name: 'B.R', description: 'Burette Reading of EDTA (ml)' },
      { name: '0.01', description: 'Normality of EDTA' },
      { name: '0.0313', description: 'Conversion factor' },
      { name: 'W', description: 'Sample weight (g)' },
    ],
    example: {
      description: 'If B.R = 3.5 ml and W = 10g',
      calculation: 'Phosphatide = (3.5 × 0.01 × 0.0313 × 1000000) / 10 = 1095.5 / 10 = 109.55 ppm',
      result: 'Phosphatide = 109.55 ppm',
    },
  },
  {
    id: 'f6',
    name: 'Purity Percentage Formula',
    category: 'Quality Tests',
    expression: 'Purity % = (V × N × 49 × 100) / (1000 × 10 × W)',
    variables: [
      { name: 'V', description: 'Burette Reading (ml)' },
      { name: 'N', description: 'Normality of NaOH' },
      { name: '49', description: 'Equivalent weight of phosphoric acid' },
      { name: 'W', description: 'Sample weight (g)' },
    ],
  },
  {
    id: 'f7',
    name: 'Hardness Formula',
    category: 'Water Tests',
    expression: 'Hardness (ppm) = Reading × 20',
    variables: [
      { name: 'Reading', description: 'EDTA burette reading (ml)' },
      { name: '20', description: 'Multiplication factor' },
    ],
    example: {
      description: 'If Reading = 4.5 ml',
      calculation: 'Hardness = 4.5 × 20 = 90 ppm',
      result: 'Hardness = 90 ppm as CaCO3',
    },
  },
  {
    id: 'f8',
    name: 'Caustic Alkalinity Formula',
    category: 'Water Tests',
    expression: 'Caustic Alkalinity = (B.R × 0.1 × 40 × 10^6) / (1000 × W)',
    variables: [
      { name: 'B.R', description: 'Burette Reading with phenolphthalein (ml)' },
      { name: '0.1', description: 'Normality of HCl' },
      { name: '40', description: 'Equivalent weight of NaOH' },
      { name: 'W', description: 'Sample weight (g)' },
    ],
  },
  {
    id: 'f9',
    name: 'Total Alkalinity Formula',
    category: 'Water Tests',
    expression: 'Total Alkalinity = (B.R × 0.1 × 100 × 10^6) / (1000 × W)',
    variables: [
      { name: 'B.R', description: 'Total Burette Reading (ml)' },
      { name: '0.1', description: 'Normality of HCl' },
      { name: '100', description: 'Equivalent weight of CaCO3' },
      { name: 'W', description: 'Sample weight (g)' },
    ],
  },
  {
    id: 'f10',
    name: 'Phosphorus Value Formula',
    category: 'Chemical Tests',
    expression: 'Phosphorus Value = (Phosphatide Value × 30) / 10000',
    variables: [
      { name: 'Phosphatide Value', description: 'Measured phosphatide content' },
      { name: '30', description: 'Conversion factor' },
      { name: '10000', description: 'Scaling factor' },
    ],
  },
  {
    id: 'f11',
    name: 'PPM to Percentage Conversion',
    category: 'General',
    expression: '% = (Answer × 30) / 10000',
    variables: [
      { name: 'Answer', description: 'PPM value' },
      { name: '30', description: 'Conversion factor' },
      { name: '10000', description: 'Scaling factor' },
    ],
  },
  {
    id: 'f12',
    name: 'IV Standard Solution Formula',
    category: 'Chemical Tests',
    expression: 'Factor = (W × 1000) / (49 × B.R)',
    variables: [
      { name: 'W', description: 'Weight of potassium dichromate (g)' },
      { name: '49', description: 'Equivalent weight factor' },
      { name: 'B.R', description: 'Burette reading (ml)' },
    ],
  },
  {
    id: 'f13',
    name: 'Bleachability of Acidity Formula',
    category: 'Quality Tests',
    expression: 'Bleachability = (B.R × 0.0532 × 36.5 × 100 × 100) / (1000 × 10 × 10)',
    variables: [
      { name: 'B.R', description: 'Burette Reading (ml)' },
      { name: '0.0532', description: 'Factor' },
      { name: '36.5', description: 'Equivalent weight of HCl' },
    ],
  },
  {
    id: 'f14',
    name: 'SFI Theoretical Dilatation Formula',
    category: 'Physical Tests',
    expression: 'If 10% H52 = 10 (amount) + 90 (amount)',
    variables: [
      { name: 'H52', description: 'Hard fraction' },
      { name: '10', description: 'Percentage of hard fraction' },
      { name: '90', description: 'Percentage of soft fraction' },
    ],
  },
];

export const categories = [
  { id: 'all', name: 'All Tests', description: 'Complete list of all oil testing methods' },
  { id: 'chemical', name: 'Chemical Tests', description: 'Tests involving chemical reactions' },
  { id: 'physical', name: 'Physical Tests', description: 'Tests measuring physical properties' },
  { id: 'quality', name: 'Quality Tests', description: 'Quality assessment tests' },
  { id: 'safety', name: 'Safety Tests', description: 'Safety and water quality tests' },
];

export const quickRanges = {
  moisture: {
    SBO: '0.20%',
    RSO: '0.20%',
    DryOut: '< 0.10%',
  },
  peroxideValue: {
    CrudeOil: '2-5',
    BleachOil: '0.8',
    Deodorizer: '0.4-0.5',
    CookingOil: '10',
    Banaspati: '5',
    Rancid: '12+',
  },
  iodineValue: {
    Ghee: '5',
    Oil: '10',
  },
  refractiveIndex: {
    Range: '1.5 - 1.8',
  },
};

export const vivaQuestions = [
  {
    question: 'What is FFA?',
    answer: 'FFA is the amount of broken fatty acid which neutralize by alkali',
  },
  {
    question: 'What is Peroxide Value (PV)?',
    answer: 'In terms of milli equivalent peroxide per 1 kg of sample which oxidized potassium iodide under testing condition',
  },
  {
    question: 'What is Rancidity?',
    answer: 'Oxidation of oil by light, heat, air and moisture',
  },
  {
    question: 'What is Cloud Point?',
    answer: 'Temperature at which crystal form or first stage of crystallization',
  },
  {
    question: 'What is Iodine Value?',
    answer: 'Measure of unsaturation of fatty acid / number of centigrams of iodine absorbed per gram of sample',
  },
  {
    question: 'What is Slip Melting Point?',
    answer: 'Index of the temperature at which fat becomes soften to slip or run',
  },
  {
    question: 'What is Refractive Index?',
    answer: 'Ratio of speed of light in vacuum to speed in substance',
  },
  {
    question: 'What does Soap Content indicate?',
    answer: 'Soap content is alkalinity of substances',
  },
  {
    question: 'What does Cold Test measure?',
    answer: 'Cold test measures the resistance of the sample to crystallization and commonly used as an index of winterizing',
  },
  {
    question: 'What is Halphen Test?',
    answer: 'Detection of cotton seed of vegetables oil and fat - this test is qualitative detection of cotton seed',
  },
  {
    question: 'What are Smoke/Flash Points?',
    answer: 'Fats 350°F, Lard 361-401°F, Shortening 356-370°F, Vegetables oil 441-450°F',
  },
  {
    question: 'What is the principle of Wax Test?',
    answer: 'Acetone are wax soluble when it react with wax it become hazy',
  },
  {
    question: 'What is Total Fatty Matter?',
    answer: 'Substances which are soluble in ordinary fat solvent',
  },
  {
    question: 'What is TDS?',
    answer: 'Total Dissolved Solid expressed in ppm',
  },
  {
    question: 'What is Hardness?',
    answer: 'Measured calcium and magnesium salt concentration',
  },
  {
    question: 'What is the safe limit of Carbon Monoxide?',
    answer: 'Limit near to boiler is 10 ppm and measure 10 feet far away to desired place',
  },
];

export const nutritionalInfo = [
  {
    topic: 'Micronutrients Fortification',
    points: [
      'KPK produce more loose oil 29% as compared to other province',
      'If percentage increase from 20% of micronutrients deficiency in any province/country so fortification is compulsorily',
      '30% death due to cardiovascular disease because of iTFA (Industrial Trans Fat)',
      'Malnutrition stunting reason is short height',
      'Bio fortification is done directly through land/agriculture but disadvantage is less production',
    ],
  },
  {
    topic: 'What is Ideal Oil?',
    points: ['Cost', 'Nutrient', 'Functionality'],
  },
  {
    topic: 'Stages of Oil During Frying',
    points: [
      'Breaking Oil: First fry not good like color, crispiness, taste etc',
      'Fresh Oil',
      'Optimum Oil: Best point for cooking',
      'Degradating',
      'Running Away',
    ],
  },
  {
    topic: 'Effects of Overheating',
    points: [
      'Due to heat fat burns and acrylamide and acrolein produce',
      'Causes sticky feeling in mouth (like in bakarkhani)',
    ],
  },
];
