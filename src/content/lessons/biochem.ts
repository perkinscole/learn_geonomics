import type { Lesson } from '../types';

export const biochemLessons: Lesson[] = [
  // ---------------------------------------------------------------- 1
  {
    id: 'biochem-1',
    strand: 'biochem',
    order: 1,
    tier: 'novice',
    title: 'Amino acids and protein structure',
    minutes: 8,
    conceptIds: ['bio.amino-acids', 'bio.protein-structure'],
    summary: 'Proteins are chains of 20 kinds of amino acid, and the order of those amino acids largely decides the three-dimensional shape that lets a protein do its job.',
    body: [
      { type: 'h', text: 'Twenty building blocks' },
      {
        type: 'p',
        text: 'A protein is a chain of [[amino acid]]s. Human cells use 20 standard ones. All 20 share the same backbone: an amino group, a central carbon and a carboxyl group. Attached to the central carbon is one variable part, the [[side chain]]. The backbone is what links into the chain. The side chain gives each amino acid its character.',
      },
      {
        type: 'table',
        head: ['Side-chain group', 'Behavior in water', 'Examples'],
        rows: [
          ['Nonpolar ([[hydrophobic]])', 'Avoids water, usually buried inside the protein', 'Leucine, valine, phenylalanine'],
          ['Polar, uncharged', 'Forms hydrogen bonds with water', 'Serine, threonine, glutamine'],
          ['Positively charged', 'Attracts negative charges, usually on the surface', 'Lysine, arginine'],
          ['Negatively charged', 'Attracts positive charges, usually on the surface', 'Aspartate, glutamate'],
        ],
      },
      {
        type: 'p',
        text: 'Three are worth knowing individually. Cysteine can form a covalent [[disulfide bond]] with another cysteine. Proline has a rigid ring that kinks the chain. Glycine has the smallest side chain, a single hydrogen atom, and makes the chain flexible.',
      },
      {
        type: 'p',
        text: 'Amino acids are joined by [[peptide bond]]s. The carboxyl group of one reacts with the amino group of the next, and a water molecule is released. The resulting chain is a [[polypeptide]]. It has a direction: it starts at the N-terminus (free amino group) and ends at the C-terminus (free carboxyl group). Sequences are written in that order, often with one-letter codes such as M for methionine.',
      },
      { type: 'h', text: 'Four levels of structure' },
      {
        type: 'list',
        items: [
          '**Primary**: the amino-acid sequence itself.',
          '**Secondary**: local repeating patterns, mainly the [[alpha helix]] (a coil) and the [[beta sheet]] (strands lying side by side). Hydrogen bonds between backbone atoms hold them together.',
          '**Tertiary**: the full three-dimensional shape of one chain. In water-soluble proteins it is driven largely by hydrophobic side chains packing into a core, away from water.',
          '**Quaternary**: several folded chains assembled into one unit. Hemoglobin, the oxygen carrier in red blood cells, is four chains.',
        ],
      },
      { type: 'h', text: 'Sequence, shape, function' },
      {
        type: 'p',
        text: 'For most proteins the sequence holds enough information to specify the folded shape under the conditions inside a cell. The shape creates pockets and surfaces that bind other molecules, and binding is how proteins act. This is why one amino-acid change can be harmless (leucine swapped for the similar isoleucine on the surface) or destructive (a charged side chain forced into the hydrophobic core).',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Sequence largely determines shape, and shape determines what a protein can bind and do. To predict the effect of a change, ask what kind of side chain was lost, what kind was gained, and where it sits.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Not every protein has one fixed shape. Many have flexible, disordered regions that only take shape when they bind a partner. Tau, a protein central to FTD, is largely disordered on its own.',
      },
    ],
    analogy: {
      text: 'The primary structure is a string over a 20-character alphabet. The folded protein is the object you get when that string is deserialized: a one-dimensional encoding becomes a three-dimensional thing with behavior. Two strings that differ by one character usually give nearly the same object, but a change at a critical position can break it.',
      breaksDown: 'There is no deserializer program. Folding is physics: the chain moves under thermal motion until it settles. The result depends on the environment (temperature, acidity, neighboring molecules), the same string can sometimes settle into more than one shape, and some regions never settle at all.',
    },
    workedExample: {
      title: 'From preproinsulin to insulin, by the numbers',
      blocks: [
        {
          type: 'p',
          text: 'The INS gene encodes one polypeptide of 110 amino acids, called preproinsulin. Mature [[insulin]] is much smaller. Follow the chain through its processing.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'The first 24 amino acids are a signal sequence that directs the chain into the secretory pathway. It is cut off. 110 − 24 = 86 amino acids remain: proinsulin.',
            'Proinsulin folds. Three disulfide bonds form between pairs of cysteines, locking the shape.',
            'Enzymes cut out a middle segment. What remains is two chains: the B chain (30 amino acids) and the A chain (21 amino acids). 30 + 21 = 51 amino acids of mature insulin.',
            'The removed middle, 86 − 51 = 35 amino acids, is mostly the [[C-peptide]] (31 amino acids, plus 4 trimmed at the cut sites).',
            'Two of the disulfide bonds join the A chain to the B chain. The third lies within the A chain.',
          ],
        },
        {
          type: 'p',
          text: 'Notice the order of events: the chain folds and is cross-linked while still one piece, and is cut afterwards. The connecting segment helps the two future chains find the correct arrangement. C-peptide is released into the blood in equal amounts with insulin.',
        },
      ],
    },
    checks: [
      {
        id: 'biochem-1-c1',
        conceptId: 'bio.amino-acids',
        difficulty: 1,
        prompt: 'What distinguishes one of the 20 standard amino acids from another?',
        answer: 1,
        choices: [
          { text: 'The backbone atoms that form the peptide bond', explanation: 'The backbone (amino group, central carbon, carboxyl group) is the same in all 20. That shared backbone is what lets any amino acid link to any other.' },
          { text: 'The side chain attached to the central carbon', explanation: 'Correct. The [[side chain]] is the only variable part, and it sets the charge, size and affinity for water.' },
          { text: 'Which of the four bases it contains', explanation: 'Bases (A, C, G, T or U) belong to DNA and RNA. Amino acids contain no bases.' },
          { text: 'Its position in the chain, N-terminal or C-terminal', explanation: 'Position describes where an amino acid sits in a particular protein, not what kind of amino acid it is.' },
        ],
      },
      {
        id: 'biochem-1-c2',
        conceptId: 'bio.amino-acids',
        difficulty: 1,
        prompt: 'In a folded protein that works dissolved in water, where are leucine and valine side chains most often found?',
        answer: 2,
        choices: [
          { text: 'On the surface, forming hydrogen bonds with water', explanation: 'That describes polar side chains such as serine. Leucine and valine are nonpolar and do not bond well with water.' },
          { text: 'At the two ends of the chain only', explanation: 'Nothing restricts hydrophobic amino acids to the termini. Their location in the fold depends on their chemistry, not on chain position.' },
          { text: 'Packed in the interior, away from water', explanation: 'Correct. Leucine and valine are [[hydrophobic]], and burying them in a core is a major driving force of folding.' },
          { text: 'Paired with each other through disulfide bonds', explanation: 'Only cysteine forms disulfide bonds. Leucine and valine have no sulfur atom.' },
        ],
      },
      {
        id: 'biochem-1-c3',
        conceptId: 'bio.protein-structure',
        difficulty: 1,
        prompt: 'An alpha helix is an example of which level of protein structure?',
        answer: 0,
        choices: [
          { text: 'Secondary', explanation: 'Correct. The [[alpha helix]] is a local pattern held by hydrogen bonds between backbone atoms, which is the definition of secondary structure.' },
          { text: 'Primary', explanation: 'Primary structure is only the order of amino acids. It says nothing about shape.' },
          { text: 'Tertiary', explanation: 'Tertiary structure is the overall three-dimensional shape of a whole chain, which usually contains several helices and sheets packed together.' },
          { text: 'Quaternary', explanation: 'Quaternary structure describes how separate chains assemble. A single helix is a feature within one chain.' },
        ],
      },
      {
        id: 'biochem-1-c4',
        conceptId: 'bio.protein-structure',
        difficulty: 2,
        prompt: 'A protein is gently heated until it unfolds and stops working. No peptide bonds are broken. Which level of structure is still intact?',
        answer: 3,
        choices: [
          { text: 'Tertiary', explanation: 'Unfolding is the loss of tertiary structure. The three-dimensional shape is exactly what heat has disrupted.' },
          { text: 'Secondary', explanation: 'Helices and sheets depend on hydrogen bonds, which are weak and are disrupted by heating along with the overall fold.' },
          { text: 'Quaternary', explanation: 'Assembly of chains depends on their folded surfaces fitting together, so it is lost when the chains unfold.' },
          { text: 'Primary', explanation: 'Correct. The sequence is held by covalent [[peptide bond]]s, which survive gentle heating. Only the weaker interactions behind the higher levels are lost.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'biochem-1-x1',
        conceptId: 'bio.amino-acids',
        difficulty: 3,
        prompt: 'In sickle cell disease, one amino acid on the surface of a hemoglobin chain changes from glutamate (negatively charged) to valine (nonpolar). Hemoglobin is packed at very high concentration inside red blood cells. From side-chain chemistry alone, what is the most likely consequence?',
        answer: 1,
        choices: [
          { text: 'The chain can no longer form peptide bonds at that position, so the protein is cut in two', explanation: 'Peptide bonds are made by the backbone, which is identical for every amino acid. Changing a side chain does not break the chain.' },
          { text: 'A hydrophobic patch appears on the surface, so hemoglobin molecules tend to stick to each other', explanation: 'Correct. A water-avoiding side chain exposed on the surface can bury itself against another molecule, and at high concentration the molecules assemble into long fibers. This is what happens in sickle cell disease.' },
          { text: 'Nothing, because surface positions do not affect protein behavior', explanation: 'Surface positions matter less for the core fold, but they control how a protein interacts with water and with other molecules.' },
          { text: 'The protein gains an extra negative charge and repels other hemoglobin molecules more strongly', explanation: 'The change removes a negative charge. Glutamate is the charged one, valine is not.' },
        ],
      },
      {
        id: 'biochem-1-x2',
        conceptId: 'bio.protein-structure',
        difficulty: 3,
        prompt: 'A variant of the INS gene replaces one of the cysteines that links the insulin A chain to the B chain with serine, which cannot form disulfide bonds. Which description of the direct structural effect is most accurate?',
        answer: 2,
        choices: [
          { text: 'Primary structure is unchanged, but secondary structure is lost entirely', explanation: 'The sequence has changed by one amino acid, so primary structure is changed. Nothing here predicts the complete loss of helices.' },
          { text: 'Only quaternary structure is affected, because disulfide bonds exist only between separate proteins', explanation: 'Disulfide bonds also form within a single chain, and in insulin they form while the molecule is still one chain (proinsulin).' },
          { text: 'Primary structure changes by one amino acid, and the fold loses a covalent cross-link that helps hold the two chains in the correct arrangement', explanation: 'Correct. One letter of the sequence changes, and the consequence appears at the level of the three-dimensional structure: one of the two [[disulfide bond]]s joining the chains can no longer form.' },
          { text: 'The peptide bond next to the serine becomes unable to form, so translation stops there', explanation: 'Serine forms peptide bonds like any other amino acid. The missing feature is the sulfur atom in the side chain, not anything in the backbone.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    id: 'biochem-2',
    strand: 'biochem',
    order: 2,
    tier: 'novice',
    title: 'Enzymes and cell signaling',
    minutes: 8,
    conceptIds: ['bio.enzymes', 'bio.signaling'],
    summary: 'Enzymes are regulated protein catalysts, and cells chain them into signaling cascades that carry a message from a receptor on the surface to targets inside.',
    body: [
      { type: 'h', text: 'Enzymes speed up specific reactions' },
      {
        type: 'p',
        text: 'Most chemical reactions a cell needs would be far too slow on their own. An [[enzyme]] is a catalyst, almost always a protein, that makes one particular reaction run much faster. The molecule it acts on is its [[substrate]]. The substrate fits into a pocket called the [[active site]], where the enzyme lowers the energy barrier of the reaction.',
      },
      {
        type: 'list',
        items: [
          'An enzyme is not used up. One enzyme molecule can process many substrate molecules.',
          'An enzyme is specific. The shape and chemistry of the active site accept only certain substrates.',
          'An enzyme changes the speed of a reaction, not which direction is energetically favorable.',
        ],
      },
      {
        type: 'p',
        text: 'Enzyme names usually end in -ase. Two kinds matter throughout this course. A [[kinase]] attaches a phosphate group, taken from ATP (the main energy-carrying molecule of the cell), to a target. A [[phosphatase]] removes it.',
      },
      { type: 'h', text: 'Enzymes are regulated' },
      {
        type: 'p',
        text: 'A cell controls how much enzyme it makes, but it also switches existing enzymes on and off. A small molecule can bind away from the active site and change the shape of the enzyme. Or the enzyme can be modified by [[phosphorylation]]: a bulky, negatively charged phosphate added to a serine, threonine or tyrosine side chain changes the shape or the binding surfaces of the protein. Many drugs are inhibitors that block an active site.',
      },
      { type: 'h', text: 'Signaling: getting a message into the cell' },
      {
        type: 'p',
        text: 'Cells sense their surroundings with [[receptor]]s, proteins that bind a specific signal molecule, the [[ligand]]. Hormones such as insulin are ligands that travel in the blood. Many ligands cannot cross the cell membrane and do not need to. The receptor spans the membrane: the ligand binds outside, the receptor changes shape, and the part inside the cell becomes active.',
      },
      {
        type: 'p',
        text: 'What follows is a [[signaling cascade]]. Each activated protein activates the next, often one kinase phosphorylating another. Some cascades also produce a [[second messenger]], a small molecule such as cyclic AMP that diffuses quickly through the cell.',
      },
      {
        type: 'list',
        items: [
          '**Amplification**: each active enzyme activates many copies of the next, so a few ligand molecules cause a large response.',
          '**Specificity**: only cells that make the receptor respond.',
          '**Termination**: phosphatases remove phosphates, second messengers are broken down, and receptors are pulled inside the cell. A signal that cannot be switched off is as harmful as one that cannot be switched on.',
        ],
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A signal is a change in protein shape and activity passed from one protein to the next. Phosphorylation by kinases, reversed by phosphatases, is the most common switch.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Phosphorylation does not always mean "on". Depending on the protein and the site, adding a phosphate can activate, inhibit, relocate or mark a protein for destruction.',
      },
    ],
    analogy: {
      text: 'A signaling cascade is an event pipeline with fan-out. A receptor is a listener subscribed to one event type. When the event arrives, it publishes to downstream handlers (kinases), and each handler emits many events to the next stage, so one input message becomes thousands of outputs. Phosphatases act like a time-to-live that clears state so the pipeline returns to idle.',
      breaksDown: 'Nothing is addressed or queued. Molecules find their targets by random collision, so the same kinase can hit proteins in other pathways (crosstalk), and where a protein sits in the cell matters as much as whether it is active. The values are also not discrete events but concentrations that vary continuously, and each step is noisy.',
    },
    workedExample: {
      title: 'Glucagon tells a liver cell to release glucose',
      blocks: [
        {
          type: 'p',
          text: 'When blood glucose is low, the hormone [[glucagon]] reaches the liver. Liver cells store glucose as glycogen, a branched chain of glucose units. Trace the message.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Glucagon (ligand) binds its receptor on the outside of a liver cell. It does not enter.',
            'The receptor activates a relay protein on the inner face of the membrane, which switches on an enzyme that makes cyclic AMP, a second messenger.',
            'Cyclic AMP binds and activates a kinase called protein kinase A.',
            'Protein kinase A phosphorylates a second kinase, activating it.',
            'The second kinase phosphorylates the enzyme glycogen phosphorylase, activating it. This enzyme cuts glucose units off glycogen.',
          ],
        },
        {
          type: 'p',
          text: 'Now count. Suppose, purely for illustration, that each of four enzyme stages gives a 10-fold gain. One bound receptor then leads to 10 × 10 × 10 × 10 = 10⁴ glucose units released per unit time. Real gains differ at each stage, but the principle holds: gain multiplies across stages.',
        },
        {
          type: 'p',
          text: 'When glucagon falls, cyclic AMP is broken down and phosphatases strip the phosphates. The pathway resets.',
        },
      ],
    },
    checks: [
      {
        id: 'biochem-2-c1',
        conceptId: 'bio.enzymes',
        difficulty: 1,
        prompt: 'Which statement about enzymes is correct?',
        answer: 0,
        choices: [
          { text: 'An enzyme speeds up a specific reaction and can be reused many times', explanation: 'Correct. An [[enzyme]] lowers the energy barrier of one reaction and is released unchanged, ready for the next substrate molecule.' },
          { text: 'An enzyme is consumed by the reaction it catalyzes', explanation: 'That would make it a reactant, not a catalyst. Enzymes come out of the reaction unchanged.' },
          { text: 'An enzyme makes an energetically unfavorable reaction favorable', explanation: 'Enzymes change speed only. They do not change which direction a reaction tends to go.' },
          { text: 'Any enzyme will act on any molecule that reaches its surface', explanation: 'Enzymes are specific. Only substrates that fit the active site are processed.' },
        ],
      },
      {
        id: 'biochem-2-c2',
        conceptId: 'bio.enzymes',
        difficulty: 1,
        prompt: 'What does a kinase do?',
        answer: 3,
        choices: [
          { text: 'Removes a phosphate group from a target', explanation: 'That is a [[phosphatase]]. Kinases and phosphatases have opposite effects.' },
          { text: 'Cuts a protein into shorter pieces', explanation: 'Enzymes that cut proteins are called proteases. Kinases leave the chain intact.' },
          { text: 'Binds a hormone on the outside of the cell', explanation: 'That describes a receptor. Some receptors are also kinases, but binding a hormone is not what defines a kinase.' },
          { text: 'Transfers a phosphate group from ATP to a target', explanation: 'Correct. A [[kinase]] phosphorylates its targets, which commonly switches their activity.' },
        ],
      },
      {
        id: 'biochem-2-c3',
        conceptId: 'bio.signaling',
        difficulty: 1,
        prompt: 'A hormone cannot cross the cell membrane. How can it still change what happens inside a cell?',
        answer: 2,
        choices: [
          { text: 'It cannot. Only molecules that enter the cell have an effect', explanation: 'Many hormones, including insulin and glucagon, act entirely from outside the cell.' },
          { text: 'It dissolves a hole in the membrane and nutrients flow in', explanation: 'Hormones do not damage the membrane. They act through specific receptor proteins.' },
          { text: 'It binds a receptor that spans the membrane, and the receptor passes the signal inward', explanation: 'Correct. Binding outside changes the shape of the [[receptor]], which activates its inner part and starts a cascade.' },
          { text: 'It is converted into a second messenger that then crosses the membrane', explanation: 'A [[second messenger]] is a different molecule made inside the cell in response to the receptor. The hormone itself stays outside.' },
        ],
      },
      {
        id: 'biochem-2-c4',
        conceptId: 'bio.signaling',
        difficulty: 2,
        prompt: 'Glucagon circulates in the blood and reaches nearly every tissue, yet it acts mainly on the liver. What is the best explanation?',
        answer: 1,
        choices: [
          { text: 'Glucagon is too large to leave the blood vessels in other tissues', explanation: 'Access is not the limit. The hormone reaches many cell types but most have nothing that recognizes it.' },
          { text: 'Liver cells make the glucagon receptor, and most other cells do not', explanation: 'Correct. A cell responds to a ligand only if it makes the matching receptor. Which receptors a cell makes determines which signals it hears.' },
          { text: 'Only liver cells contain kinases', explanation: 'All cells contain hundreds of kinases. What differs is which receptors feed into them.' },
          { text: 'The cascade amplifies more strongly in the liver, and other tissues respond too weakly to notice', explanation: 'Amplification acts on a signal that has been received. Without a receptor there is nothing to amplify.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'biochem-2-x1',
        conceptId: 'bio.signaling',
        difficulty: 3,
        prompt: 'In a simplified cascade, one ligand-bound receptor activates 5 molecules of kinase A. Each active kinase A activates 20 molecules of kinase B. Each active kinase B converts 100 substrate molecules per second. With 3 receptors occupied, roughly how many substrate molecules are converted per second?',
        answer: 0,
        choices: [
          { text: '30,000', explanation: 'Correct. Gains multiply across stages: 5 × 20 × 100 = 10,000 per receptor, and three receptors give 30,000.' },
          { text: '10,000', explanation: 'That is the output from a single occupied receptor. Three are occupied.' },
          { text: '375', explanation: 'This adds the stage gains (5 + 20 + 100) and multiplies by 3. Each active molecule activates many of the next, so the gains multiply.' },
          { text: '300', explanation: 'This counts only the final enzyme step for three molecules and ignores the fan-out at the two kinase stages.' },
        ],
      },
      {
        id: 'biochem-2-x2',
        conceptId: 'bio.enzymes',
        difficulty: 3,
        prompt: 'A signaling kinase is active only while it carries a phosphate on one tyrosine. A specific phosphatase normally removes that phosphate. A mutation destroys the active site of the phosphatase. The receptor and ligand are normal. What do you expect after the ligand is washed away?',
        answer: 3,
        choices: [
          { text: 'The kinase is never activated, because phosphatases are needed to add the phosphate', explanation: 'Phosphates are added by kinases. Phosphatases only remove them.' },
          { text: 'The signal ends at the normal time, because removing the ligand is what ends a signal', explanation: 'Removing the ligand stops new activation, but kinase molecules that are already phosphorylated stay active until something removes the phosphate.' },
          { text: 'The kinase is destroyed, because unphosphorylated proteins are unstable', explanation: 'Nothing in the scenario leads to an unphosphorylated kinase, and lacking a phosphate does not in general make a protein unstable.' },
          { text: 'The kinase stays active much longer than normal, so the downstream response persists', explanation: 'Correct. The off-switch is broken. Activation still depends on the ligand, but termination depended on the [[phosphatase]], so the signal outlasts its stimulus.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    id: 'biochem-3',
    strand: 'biochem',
    order: 3,
    tier: 'developing',
    title: 'Glucose homeostasis and insulin signaling',
    minutes: 9,
    conceptIds: ['bio.glucose-homeostasis', 'bio.insulin-signaling'],
    summary: 'Insulin and glucagon from the pancreas hold blood glucose in a narrow range, and insulin acts on muscle and fat through a kinase cascade that moves GLUT4 transporters to the cell surface.',
    body: [
      { type: 'h', text: 'Why blood glucose is regulated' },
      {
        type: 'p',
        text: 'Glucose is the main fuel carried in blood, and the brain depends on a steady supply. Too little impairs the brain within minutes. Too much, sustained for years, damages blood vessels and nerves. In a healthy person, fasting blood glucose stays at roughly 4 to 6 mmol/L (about 70 to 100 mg/dL). It rises after a meal and returns within a couple of hours. Holding a variable in range like this is called [[homeostasis]].',
      },
      { type: 'h', text: 'Two hormones with opposite effects' },
      {
        type: 'p',
        text: 'Scattered through the pancreas are small clusters of hormone-producing cells, the [[pancreatic islet]]s. Their [[beta cell]]s release [[insulin]] when glucose rises. Their [[alpha cell]]s release [[glucagon]] when glucose falls.',
      },
      {
        type: 'table',
        head: ['Hormone', 'Released when glucose is', 'Main effects'],
        rows: [
          ['Insulin', 'High', 'Muscle and fat take up glucose. The liver stores glucose as [[glycogen]] and stops releasing it.'],
          ['Glucagon', 'Low', 'The liver breaks down glycogen, makes new glucose, and releases it into the blood.'],
        ],
      },
      {
        type: 'p',
        text: 'Each hormone removes the condition that triggered it. That is [[negative feedback]].',
      },
      {
        type: 'p',
        text: 'A beta cell senses glucose by burning it. Glucose enters and is metabolized, so the ATP level rises. ATP closes a potassium channel, the voltage across the membrane changes, calcium flows in, and vesicles filled with insulin fuse with the surface and empty into the blood. The rate of glucose metabolism is the sensor.',
      },
      { type: 'h', text: 'From insulin to glucose uptake' },
      {
        type: 'p',
        text: 'In a muscle or fat cell, the message travels through a cascade of the kind described in the previous lesson.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Insulin binds the [[insulin receptor]] on the cell surface. The inner part of this receptor is a kinase that phosphorylates tyrosines. Binding activates it, and it first phosphorylates itself.',
          'The receptor phosphorylates [[IRS]] proteins (insulin receptor substrates). These are adaptors: once phosphorylated, they become docking sites.',
          '[[PI3K]] docks on IRS and becomes active. It is a kinase that phosphorylates a lipid in the membrane, turning PIP2 into PIP3.',
          'PIP3 draws the kinase [[AKT]] to the membrane, where other kinases phosphorylate and activate it.',
          'AKT phosphorylates proteins that hold back storage vesicles carrying [[GLUT4]], a glucose transporter. The vesicles fuse with the surface. More transporters in the membrane means more glucose enters.',
        ],
      },
      {
        type: 'p',
        text: 'AKT has many other targets. It also promotes glycogen synthesis and, in the liver, reduces glucose production.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Insulin receptor → IRS → PI3K → AKT → GLUT4 to the surface. Insulin does not carry glucose into the cell. It changes how many transporters sit in the membrane.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Not every tissue needs insulin to take up glucose. GLUT4 is found mainly in muscle and fat. The brain and liver use other transporters that sit in the membrane all the time.',
      },
    ],
    analogy: {
      text: 'Glucose regulation is a feedback control loop. Blood glucose is the controlled variable. Beta and alpha cells are sensor and controller combined. Insulin and glucagon are two control signals pushing in opposite directions, and liver, muscle and fat are the actuators. A disturbance (a meal, a sprint) pushes the variable off target and the loop pulls it back.',
      breaksDown: 'No set point is stored anywhere. The target range emerges from how steeply beta and alpha cells respond to glucose, and it can drift. The loop also has many more inputs than glucose: gut hormones released during a meal, nerves, adrenaline and cortisol all adjust it. And the actuators are living tissues whose sensitivity changes over days to years, which is the subject of the lesson on diabetes.',
    },
    workedExample: {
      title: 'One meal, traced through the loop',
      blocks: [
        {
          type: 'p',
          text: 'The numbers are typical values for illustration, not measurements from a particular person.',
        },
        {
          type: 'table',
          head: ['Time', 'Blood glucose', 'What is happening'],
          rows: [
            ['Before eating', '≈ 5 mmol/L', 'Insulin low, glucagon moderate. The liver trickles glucose into the blood to feed the brain.'],
            ['30 to 60 min after', '≈ 8 mmol/L', 'Glucose from the gut enters the blood. Beta cells metabolize more glucose, ATP rises, insulin is released. Glucagon falls.'],
            ['60 to 120 min', 'Falling', 'In muscle: receptor → IRS → PI3K → AKT, and GLUT4 reaches the surface. Uptake increases. The liver stops releasing glucose and builds glycogen.'],
            ['About 2 to 3 h', '≈ 5 mmol/L', 'Less glucose, so less insulin. GLUT4 is pulled back inside the cell.'],
            ['Overnight', '≈ 5 mmol/L', 'Glucagon rises relative to insulin. The liver breaks down glycogen and makes new glucose.'],
          ],
        },
        {
          type: 'p',
          text: 'Two things to notice. First, glucose is nearly the same before the meal and overnight, but the hormone balance is different: the loop holds the variable steady by changing its control signals. Second, the fall in glucose is what switches insulin off. If insulin stayed high, glucose would keep falling.',
        },
      ],
    },
    checks: [
      {
        id: 'biochem-3-c1',
        conceptId: 'bio.glucose-homeostasis',
        difficulty: 1,
        prompt: 'Which cells release insulin, and in response to what?',
        answer: 2,
        choices: [
          { text: 'Alpha cells in the pancreas, when blood glucose rises', explanation: 'Alpha cells release glucagon, and they do so when glucose falls.' },
          { text: 'Liver cells, when glycogen stores are full', explanation: 'The liver responds to insulin but does not make it.' },
          { text: 'Beta cells in the pancreas, when blood glucose rises', explanation: 'Correct. A [[beta cell]] metabolizes more glucose when more is available, and that triggers insulin release.' },
          { text: 'Muscle cells, when they need more fuel', explanation: 'Muscle is a target of insulin. It has no way to release the hormone.' },
        ],
      },
      {
        id: 'biochem-3-c2',
        conceptId: 'bio.glucose-homeostasis',
        difficulty: 2,
        prompt: 'A healthy person has not eaten for 12 hours, yet blood glucose is still about 5 mmol/L. What keeps it there?',
        answer: 0,
        choices: [
          { text: 'Glucagon is high relative to insulin, so the liver releases glucose from glycogen and newly made glucose', explanation: 'Correct. During fasting the liver is the source, and [[glucagon]] is the signal that tells it to release glucose.' },
          { text: 'Insulin is high, which tells muscle to release its stored glucose into the blood', explanation: 'Insulin is low during fasting, and its effect is to move glucose out of the blood, not into it.' },
          { text: 'Glucose from the last meal is still being absorbed from the gut', explanation: 'Absorption of a meal is finished within a few hours. After 12 hours the glucose in blood comes from the liver.' },
          { text: 'Blood glucose does not change unless a person eats, so nothing is needed', explanation: 'Tissues consume glucose continuously, the brain most of all. Without a steady supply from the liver, glucose would fall.' },
        ],
      },
      {
        id: 'biochem-3-c3',
        conceptId: 'bio.insulin-signaling',
        difficulty: 2,
        prompt: 'Which order of events is correct in a muscle cell responding to insulin?',
        answer: 3,
        choices: [
          { text: 'Insulin receptor → AKT → PI3K → IRS → GLUT4 reaches the surface', explanation: 'AKT is near the end of the chain. It is activated only after PI3K has produced PIP3 in the membrane.' },
          { text: 'Insulin receptor → PI3K → IRS → AKT → GLUT4 reaches the surface', explanation: 'IRS comes before PI3K. PI3K docks on IRS after the receptor has phosphorylated it.' },
          { text: 'GLUT4 reaches the surface → insulin enters through it → AKT → PI3K', explanation: 'GLUT4 transports glucose, not insulin, and insulin acts from outside the cell. GLUT4 movement is the output of the pathway, not its start.' },
          { text: 'Insulin receptor → IRS → PI3K → AKT → GLUT4 reaches the surface', explanation: 'Correct. The receptor phosphorylates [[IRS]], which recruits [[PI3K]], whose lipid product recruits [[AKT]], which releases the GLUT4 vesicles.' },
        ],
      },
      {
        id: 'biochem-3-c4',
        conceptId: 'bio.insulin-signaling',
        difficulty: 2,
        prompt: 'How does insulin increase the amount of glucose entering a fat cell?',
        answer: 1,
        choices: [
          { text: 'Insulin binds glucose in the blood and carries it through the membrane', explanation: 'Insulin never binds glucose. It is a signal that acts on a receptor.' },
          { text: 'It causes vesicles holding GLUT4 transporters to fuse with the cell surface', explanation: 'Correct. The transporters already exist inside the cell. The signal moves them to the membrane, where they can carry glucose in.' },
          { text: 'It switches on the GLUT4 gene so that new transporters are made from scratch each time', explanation: 'That would take hours. The response happens within minutes because existing transporters are relocated.' },
          { text: 'It makes the membrane leaky to small sugars', explanation: 'Glucose crosses the membrane only through specific transporter proteins. The membrane itself stays intact.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'biochem-3-x1',
        conceptId: 'bio.insulin-signaling',
        difficulty: 3,
        prompt: 'Muscle cells in a dish are treated with a drug that blocks the active site of PI3K, then with insulin. Which result do you expect?',
        answer: 2,
        choices: [
          { text: 'The insulin receptor is not phosphorylated, and nothing downstream happens', explanation: 'The receptor sits upstream of PI3K. Blocking a later step does not stop an earlier one.' },
          { text: 'Receptor, IRS and AKT are all phosphorylated, but GLUT4 stays inside', explanation: 'AKT activation requires PIP3, the product of PI3K. With PI3K blocked, AKT is not recruited or activated.' },
          { text: 'The receptor and IRS are phosphorylated, but AKT is not activated and GLUT4 stays inside', explanation: 'Correct. Steps upstream of the block proceed normally. Everything that depends on the lipid product of [[PI3K]] fails.' },
          { text: 'GLUT4 still reaches the surface, because insulin binds GLUT4 vesicles directly', explanation: 'Insulin stays outside the cell. The only route from insulin to the vesicles is the cascade, and it has been cut.' },
        ],
      },
      {
        id: 'biochem-3-x2',
        conceptId: 'bio.glucose-homeostasis',
        difficulty: 3,
        prompt: 'A rare tumor of beta cells releases insulin at a constant high rate, whatever the glucose level. Thinking of glucose regulation as a feedback loop, what do you predict during an overnight fast?',
        answer: 1,
        choices: [
          { text: 'Glucose stays normal, because alpha cells release more glucagon and fully cancel the insulin', explanation: 'Glucagon does rise, but insulin that never switches off keeps suppressing liver output and driving uptake. The loop was built on insulin falling.' },
          { text: 'Glucose falls abnormally low, because insulin no longer drops when glucose drops', explanation: 'Correct. The feedback link from glucose to insulin release is cut. The signal that should stop when glucose is low continues, so glucose keeps being removed from the blood.' },
          { text: 'Glucose rises, because too much insulin exhausts the GLUT4 supply', explanation: 'Constant insulin keeps GLUT4 at the surface. It does not use the transporters up.' },
          { text: 'Glucose rises, because high insulin signals the liver to release glucose', explanation: 'Insulin tells the liver to stop releasing glucose. Release is the effect of glucagon.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    id: 'biochem-4',
    strand: 'biochem',
    order: 4,
    tier: 'developing',
    title: 'Protein folding, chaperones and degradation',
    minutes: 8,
    conceptIds: ['bio.protein-folding', 'bio.protein-degradation'],
    summary: 'Proteins fold toward low-energy shapes with help from chaperones, and cells remove damaged or surplus proteins through the ubiquitin–proteasome system and through autophagy and lysosomes.',
    body: [
      { type: 'h', text: 'Folding as a search' },
      {
        type: 'p',
        text: 'A newly made chain has to fold. It cannot try every shape: a chain of 100 amino acids has an astronomical number of possible conformations, yet real proteins fold in milliseconds to seconds. The resolution is that folding is not a random search. Picture an energy landscape shaped like a funnel. Many different routes lead downhill toward the stable, working shape, called the native state. Hydrophobic side chains collapsing together, away from water, do much of the early work.',
      },
      {
        type: 'p',
        text: 'The landscape is bumpy. A chain can get stuck in a wrong shape, a state called [[misfolding]]. Misfolded proteins tend to leave hydrophobic patches exposed, and those patches stick to other proteins. The inside of a cell is extremely crowded, so this is a constant risk.',
      },
      { type: 'h', text: 'Chaperones' },
      {
        type: 'p',
        text: 'A [[chaperone]] is a protein that helps other proteins fold. Chaperones bind exposed hydrophobic stretches, keep chains from clumping, and release them for another attempt, usually spending ATP in each cycle. Many are called heat shock proteins (Hsp70, Hsp90) because cells make more of them under heat and other stress.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Chaperones do not carry the instructions for the final shape. That information is in the amino-acid sequence. Chaperones only prevent wrong turns.',
      },
      { type: 'h', text: 'Two disposal routes' },
      {
        type: 'table',
        head: ['', 'Ubiquitin–proteasome system', 'Autophagy and lysosomes'],
        rows: [
          ['How cargo is selected', 'Enzymes called E3 ligases attach a chain of [[ubiquitin]], a small tag protein. Humans have hundreds of E3 ligases, each recognizing particular targets.', 'A double membrane wraps around the cargo, forming a vesicle that fuses with a lysosome. The process is called [[autophagy]].'],
          ['Where it is destroyed', 'The [[proteasome]], a barrel-shaped complex that unfolds the protein, threads it through a narrow channel and cuts it into short peptides.', 'The [[lysosome]], an acidic compartment full of digestive enzymes.'],
          ['Typical cargo', 'Single proteins: misfolded, damaged or deliberately short-lived.', 'Bulky cargo: protein clumps, worn-out organelles, long-lived proteins.'],
        ],
      },
      {
        type: 'p',
        text: 'Degradation is also a form of control. Many healthy proteins are destroyed on schedule, because removing a protein is a fast way to end its activity.',
      },
      { type: 'h', text: 'Progranulin and the lysosome' },
      {
        type: 'p',
        text: '[[Progranulin]], the protein encoded by the GRN gene, is delivered to lysosomes and is needed for them to work normally. Losing one working copy of GRN causes frontotemporal dementia (FTD). Losing both copies causes a different, childhood-to-young-adult disease in which lysosomes fill with undigested material.',
      },
      {
        type: 'note',
        kind: 'open-question',
        text: 'It is established that too little progranulin causes FTD and that progranulin is involved in lysosomal function. What exactly progranulin does inside the lysosome, and how its shortage leads to neuron loss, is still being worked out.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Cells keep proteins healthy by three linked means: help folding (chaperones), destroy single proteins (ubiquitin and the proteasome), and digest bulky cargo (autophagy and lysosomes).',
      },
    ],
    analogy: {
      text: 'Folding is a search over an energy landscape, like an optimizer moving downhill toward a minimum, with misfolded states as local minima. Degradation is garbage collection: the proteasome frees individual objects that have been marked, and autophagy is a sweep that clears large regions at once. The freed amino acids are returned to the pool, like freed memory.',
      breaksDown: 'No algorithm runs the folding search. It is thermal motion, and the landscape itself shifts with temperature, crowding and binding partners. And unlike a garbage collector, the cell does not find unreachable objects for free: each target must be recognized and tagged by a specific enzyme, at an energy cost. Tagging is used deliberately on healthy proteins as a control mechanism, and the system has limited capacity, so it can fall behind.',
    },
    workedExample: {
      title: 'One broken copy of GRN',
      blocks: [
        {
          type: 'p',
          text: 'A person inherits one normal copy of GRN and one copy with a mutation that creates an early stop signal in the coding sequence. Follow the consequences.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Both copies are transcribed into messenger RNA.',
            'The cell detects the early stop signal in the mutant messenger RNA and destroys most of it. This is a quality-control step for RNA, separate from the protein disposal routes in this lesson.',
            'Because the mutant message is gone, almost no shortened protein is made. There is no misfolded mutant progranulin to clear.',
            'The normal copy still works, so progranulin is made at roughly half the usual level or less. This can be measured in blood.',
            'Half is not enough. A condition caused by having one working copy where two are needed is called [[haploinsufficiency]].',
            'Decades later, affected brain regions contain clumps of a different protein, TDP-43, tagged with ubiquitin.',
          ],
        },
        {
          type: 'p',
          text: 'The reasoning chain is: less progranulin → impaired lysosomes → proteins that should be cleared build up. The first and last observations are solid. The arrows between them are the open question flagged above.',
        },
      ],
    },
    checks: [
      {
        id: 'biochem-4-c1',
        conceptId: 'bio.protein-folding',
        difficulty: 1,
        prompt: 'What is the role of a chaperone?',
        answer: 0,
        choices: [
          { text: 'It binds unfolded or misfolded chains, keeps them from clumping, and gives them another chance to fold', explanation: 'Correct. A [[chaperone]] shields sticky hydrophobic stretches and releases the chain to try again.' },
          { text: 'It supplies the template that determines the final shape of the protein', explanation: 'The final shape is specified by the amino-acid sequence. Chaperones prevent wrong turns but hold no shape information.' },
          { text: 'It cuts misfolded proteins into short peptides', explanation: 'Cutting is done by the proteasome and by lysosomal enzymes. Chaperones do not degrade.' },
          { text: 'It attaches ubiquitin to proteins that should be destroyed', explanation: 'That is the job of E3 ligases. Chaperones can hand hopeless proteins over to that system, but they do not do the tagging.' },
        ],
      },
      {
        id: 'biochem-4-c2',
        conceptId: 'bio.protein-folding',
        difficulty: 2,
        prompt: 'Why do misfolded proteins tend to stick to one another?',
        answer: 3,
        choices: [
          { text: 'Misfolding breaks peptide bonds, and the broken ends rejoin with other chains', explanation: 'Misfolding changes shape, not the covalent backbone. Peptide bonds stay intact.' },
          { text: 'Misfolded proteins carry ubiquitin, which is sticky', explanation: 'Ubiquitin is a signal read by the disposal machinery. It is not what holds clumps together.' },
          { text: 'Chaperones glue them together so they can be removed in one piece', explanation: 'Chaperones do the opposite: they keep chains apart.' },
          { text: 'Hydrophobic stretches that should be buried are exposed, and they bind hydrophobic stretches on other chains', explanation: 'Correct. Hiding from water is what drives folding. When it fails within one chain, the same force drives chains together.' },
        ],
      },
      {
        id: 'biochem-4-c3',
        conceptId: 'bio.protein-degradation',
        difficulty: 1,
        prompt: 'What marks a single protein for destruction by the proteasome?',
        answer: 1,
        choices: [
          { text: 'A phosphate group added by any kinase', explanation: 'Phosphorylation is mainly a switch for activity. It can lead to tagging in some cases, but the mark the proteasome reads is ubiquitin.' },
          { text: 'A chain of ubiquitin attached by an E3 ligase', explanation: 'Correct. The [[proteasome]] recognizes ubiquitin chains, and E3 ligases decide which proteins receive them.' },
          { text: 'Being wrapped in a double membrane', explanation: 'That is how autophagy collects cargo for the lysosome. The proteasome takes single proteins directly.' },
          { text: 'An early stop signal in its messenger RNA', explanation: 'That triggers destruction of the RNA, before a protein is made. It is a separate quality-control system.' },
        ],
      },
      {
        id: 'biochem-4-c4',
        conceptId: 'bio.protein-degradation',
        difficulty: 2,
        prompt: 'A large, tightly packed clump of protein forms in a cell. Which route is better suited to remove it, and why?',
        answer: 2,
        choices: [
          { text: 'The proteasome, because it has the fastest enzymes', explanation: 'Speed is not the issue. The proteasome must unfold each protein and thread it through a narrow channel, which a tight clump resists.' },
          { text: 'The proteasome, because only it can recognize ubiquitin', explanation: 'Ubiquitin is also used to flag cargo for autophagy, and recognition does not solve the problem of size.' },
          { text: 'Autophagy, because it can enclose bulky cargo and deliver it to the lysosome', explanation: 'Correct. [[Autophagy]] wraps cargo of almost any size in membrane. The proteasome handles one unfolded chain at a time.' },
          { text: 'Chaperones, because they digest clumps back into amino acids', explanation: 'Chaperones do not digest. Some can pull chains out of clumps, but breakdown to amino acids needs the proteasome or the lysosome.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'biochem-4-x1',
        conceptId: 'bio.protein-degradation',
        difficulty: 3,
        prompt: 'Cells are treated with a drug that stops all new protein synthesis. The level of protein X is then measured: 100% at the start, 25% after 60 minutes, about 6% after 120 minutes. When a proteasome inhibitor is added as well, X stays near 100% throughout. What do the data show?',
        answer: 0,
        choices: [
          { text: 'X is degraded by the proteasome with a half-life of about 30 minutes', explanation: 'Correct. The level halves four times in 120 minutes (100 → 50 → 25 → 12.5 → 6.25), so each halving takes 30 minutes, and blocking the proteasome stops the loss.' },
          { text: 'X is degraded by the proteasome with a half-life of about 60 minutes', explanation: 'After 60 minutes only 25% remains, which is two halvings, not one.' },
          { text: 'X is degraded in lysosomes with a half-life of about 30 minutes', explanation: 'The half-life is right, but a proteasome inhibitor would not rescue a protein that was being destroyed in lysosomes.' },
          { text: 'The proteasome inhibitor increases synthesis of X, which hides its degradation', explanation: 'Synthesis is blocked in both conditions, so the difference between them can only come from degradation.' },
        ],
      },
      {
        id: 'biochem-4-x2',
        conceptId: 'bio.protein-folding',
        difficulty: 3,
        prompt: 'A mutation replaces a leucine in the hydrophobic core of an enzyme with arginine, which is positively charged. In mutant cells the messenger RNA level is normal but very little enzyme protein is found. Adding a proteasome inhibitor restores the amount of protein, yet enzyme activity stays near zero. Which interpretation fits all three observations?',
        answer: 3,
        choices: [
          { text: 'The mutation blocks transcription of the gene', explanation: 'Messenger RNA is at a normal level, so transcription is not the problem.' },
          { text: 'The mutant enzyme folds normally but the proteasome inhibitor poisons its active site', explanation: 'If it folded normally, it would not be scarce before the inhibitor was added. The inhibitor targets the proteasome, not this enzyme.' },
          { text: 'The mutant protein is never made, and the inhibitor causes a different protein to be mistaken for it', explanation: 'The protein reappears when its destruction is blocked, which means it was being made and then removed.' },
          { text: 'The mutant protein is made but cannot fold correctly, so quality control tags it and the proteasome destroys it', explanation: 'Correct. A charge in the core disrupts folding. The cell recognizes the misfolded chain and degrades it. Blocking degradation saves the protein from destruction but not from being misfolded, so it stays inactive.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    id: 'biochem-5',
    strand: 'biochem',
    order: 5,
    tier: 'proficient',
    title: 'Type 1 and type 2 diabetes',
    minutes: 9,
    conceptIds: ['bio.diabetes-types', 'bio.insulin-resistance'],
    summary: 'Type 1 diabetes is autoimmune destruction of beta cells, while type 2 combines insulin resistance with beta cells that fail to compensate, and both end in chronically high blood glucose.',
    body: [
      { type: 'h', text: 'One outcome, two different failures' },
      {
        type: 'p',
        text: 'Diabetes mellitus means chronically high blood glucose. The control loop from the lesson on glucose homeostasis can fail in more than one place, and the two main types fail differently.',
      },
      {
        type: 'table',
        head: ['', 'Type 1', 'Type 2'],
        rows: [
          ['Core problem', 'The immune system destroys beta cells', 'Tissues respond poorly to insulin, and beta cells cannot make enough to compensate'],
          ['Insulin production', 'Very low or absent', 'Often normal or high early on, then declining. Too little for the need.'],
          ['Typical onset', 'Often childhood or youth, but possible at any age', 'Usually adulthood, though increasingly seen earlier'],
          ['Share of cases', 'Roughly 5 to 10%', 'Roughly 90%'],
          ['Genetic risk', 'Strongest signals in immune-system (HLA) genes', 'Many common variants of small effect, the strongest near TCF7L2'],
        ],
      },
      {
        type: 'p',
        text: '[[Type 1 diabetes]] is a case of [[autoimmunity]]: immune cells attack the body\'s own beta cells. Antibodies against beta-cell proteins (autoantibodies) appear in the blood, often years before symptoms, and serve as markers of the process. Remaining insulin production can be estimated from [[C-peptide]], which beta cells release one-for-one with insulin. Once most beta cells are gone the body cannot make insulin, so it has to be supplied from outside.',
      },
      { type: 'h', text: 'Insulin resistance' },
      {
        type: 'p',
        text: '[[Insulin resistance]] means that a given concentration of insulin produces a smaller effect than it should. Muscle takes up less glucose and the liver keeps releasing it. Inside cells, the steps after the receptor (IRS, PI3K, AKT) pass on less signal. Resistance is strongly associated with excess body fat, particularly in and around the liver and other abdominal organs, with physical inactivity and with inherited risk. Several molecular causes have been proposed and their relative importance is not settled.',
      },
      {
        type: 'p',
        text: 'At first, beta cells compensate by releasing more insulin. Glucose stays normal while insulin is high, and this can last for years. [[Type 2 diabetes]] appears when beta cells can no longer keep up.',
      },
      {
        type: 'note',
        kind: 'open-question',
        text: 'What makes beta cells fail in type 2 diabetes is not known. Candidates include damage from chronically high glucose and fats, stress from overloaded protein production, loss of beta-cell identity, and inherited limits on beta-cell capacity. Many people with marked insulin resistance never develop diabetes, so resistance alone is not the explanation.',
      },
      { type: 'h', text: 'Measuring it: HbA1c' },
      {
        type: 'p',
        text: 'Glucose slowly attaches, without any enzyme, to hemoglobin in red blood cells. [[HbA1c]] is the fraction of hemoglobin that carries glucose. Red cells live about four months, so HbA1c reflects average glucose over roughly the previous two to three months. A value of 6.5% or above is a widely used diagnostic threshold.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Type 2 diabetes is not simply "too little insulin". Early on there is more insulin than normal. Also, HbA1c is an average: it hides swings, and it is distorted when red cells live shorter or longer than usual.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Type 1: the insulin source is destroyed. Type 2: the response to insulin is weak and the source cannot make up the difference. High glucose appears only when supply falls below demand.',
      },
    ],
    analogy: {
      text: 'Return to the control loop. In type 1, the controller output stage is destroyed: the sensor reads high glucose but no control signal can be produced. In type 2, the actuators have lost gain, so the controller raises its output to hold the variable steady. That works until the controller saturates. From then on, error accumulates.',
      breaksDown: 'The loss of gain is not uniform. In the liver, for example, insulin can fail to stop glucose release while still promoting fat production. The controller is also not an independent part: beta cells appear to be harmed by the state they are trying to correct, which makes the failure progressive. And real cases do not sort cleanly into two boxes. Both types are heterogeneous, and features can overlap.',
    },
    workedExample: {
      title: 'Watching compensation fail in numbers',
      blocks: [
        {
          type: 'p',
          text: 'HOMA-IR is a simple research index of insulin resistance computed from one fasting blood sample: fasting glucose (mmol/L) × fasting insulin (µU/mL) ÷ 22.5. Higher means more resistant. Here are illustrative values for one person at three times, years apart.',
        },
        {
          type: 'table',
          head: ['Stage', 'Glucose', 'Insulin', 'HOMA-IR'],
          rows: [
            ['1', '5.0', '8', '5.0 × 8 ÷ 22.5 ≈ 1.8'],
            ['2', '5.4', '20', '5.4 × 20 ÷ 22.5 = 4.8'],
            ['3', '8.5', '12', '8.5 × 12 ÷ 22.5 ≈ 4.5'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Stage 1 → 2: glucose barely moves, but insulin is 2.5 times higher. Resistance has risen and beta cells are compensating. A glucose test alone would miss this.',
            'Stage 2 → 3: resistance is about the same (4.8 versus 4.5), but insulin has fallen from 20 to 12. Beta cells are no longer keeping up, and glucose rises to 8.5.',
            'What changed between stages 2 and 3 is supply, not resistance.',
          ],
        },
        {
          type: 'p',
          text: 'HOMA-IR is a rough summary used to compare groups in studies, not a precise measure for one individual.',
        },
      ],
    },
    checks: [
      {
        id: 'biochem-5-c1',
        conceptId: 'bio.diabetes-types',
        difficulty: 1,
        prompt: 'What is the underlying cause of type 1 diabetes?',
        answer: 1,
        choices: [
          { text: 'Muscle and fat cells stop responding to insulin', explanation: 'That describes insulin resistance, which is central to type 2. In type 1, tissues can respond but there is little insulin to respond to.' },
          { text: 'The immune system destroys the insulin-producing beta cells', explanation: 'Correct. [[Type 1 diabetes]] is an autoimmune disease, and the loss of beta cells leaves the body unable to make insulin.' },
          { text: 'Alpha cells stop producing glucagon', explanation: 'Loss of glucagon would tend to lower glucose, not raise it. The cells destroyed in type 1 are beta cells.' },
          { text: 'A mutation in the INS gene makes insulin inactive', explanation: 'Such mutations exist but cause rare inherited forms of diabetes. Type 1 is defined by immune destruction of the cells, not by a faulty insulin molecule.' },
        ],
      },
      {
        id: 'biochem-5-c2',
        conceptId: 'bio.diabetes-types',
        difficulty: 2,
        prompt: 'What does an HbA1c measurement tell you?',
        answer: 3,
        choices: [
          { text: 'The blood glucose concentration at the moment the sample was taken', explanation: 'That is a plain glucose measurement. HbA1c changes slowly and is hardly affected by the last meal.' },
          { text: 'How much insulin the beta cells are releasing', explanation: 'Insulin output is estimated from insulin or C-peptide levels. HbA1c measures a consequence of glucose exposure.' },
          { text: 'The number of red blood cells in the sample', explanation: 'HbA1c is a fraction of hemoglobin, not a cell count, although unusual red-cell lifespans can distort it.' },
          { text: 'Roughly the average blood glucose over the previous two to three months', explanation: 'Correct. Glucose attaches to hemoglobin gradually over the life of a red cell, so [[HbA1c]] integrates glucose exposure over that period.' },
        ],
      },
      {
        id: 'biochem-5-c3',
        conceptId: 'bio.insulin-resistance',
        difficulty: 1,
        prompt: 'Which statement best defines insulin resistance?',
        answer: 0,
        choices: [
          { text: 'Tissues respond less to a given amount of insulin, so more is needed for the same effect', explanation: 'Correct. The hormone is present but the response per unit of hormone is reduced.' },
          { text: 'The pancreas resists releasing insulin when glucose rises', explanation: 'That would be a secretion defect. Resistance refers to the target tissues, not the source.' },
          { text: 'The immune system makes antibodies that destroy insulin', explanation: 'This is not what the term means. In common insulin resistance the insulin is intact and the weakness lies in the signaling of the responding cell.' },
          { text: 'Cells have no insulin receptors', explanation: 'Receptors are present. The signal is mostly weakened at steps after the receptor.' },
        ],
      },
      {
        id: 'biochem-5-c4',
        conceptId: 'bio.insulin-resistance',
        difficulty: 2,
        prompt: 'A person has clear insulin resistance but normal fasting glucose. How is that possible?',
        answer: 2,
        choices: [
          { text: 'Insulin resistance has no effect on glucose until all GLUT4 is lost', explanation: 'Resistance reduces glucose uptake as soon as it appears. Something must be offsetting it.' },
          { text: 'Glucagon falls to zero and takes over the job of insulin', explanation: 'Glucagon raises glucose. It cannot substitute for insulin.' },
          { text: 'Beta cells are releasing more insulin than usual, which offsets the weaker response', explanation: 'Correct. This is the compensated stage: normal glucose maintained by high insulin. It can last for years.' },
          { text: 'The measurement must be wrong, because resistance always raises glucose', explanation: 'Resistance raises glucose only when the insulin supply fails to rise enough to match it.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'biochem-5-x1',
        conceptId: 'bio.insulin-resistance',
        difficulty: 3,
        prompt: 'Two study participants both have fasting glucose of 5.0 mmol/L. Fasting insulin is 6 µU/mL in participant A and 18 µU/mL in participant B. Using HOMA-IR = glucose × insulin ÷ 22.5, which conclusion is best supported?',
        answer: 2,
        choices: [
          { text: 'They are equally insulin sensitive, because their glucose is identical', explanation: 'Glucose is the controlled variable. Identical glucose says nothing about how hard the system is working to hold it there.' },
          { text: 'A is more insulin resistant, because A has less insulin available', explanation: 'A achieves the same glucose with one third of the insulin. That is higher sensitivity, not resistance.' },
          { text: 'B is about three times more insulin resistant by this index (4.0 versus about 1.3), and is holding glucose normal by compensation', explanation: 'Correct. 5.0 × 18 ÷ 22.5 = 4.0 and 5.0 × 6 ÷ 22.5 ≈ 1.3. B needs three times the insulin for the same glucose.' },
          { text: 'B has type 2 diabetes, because a HOMA-IR of 4.0 shows beta-cell failure', explanation: 'B has normal glucose and high insulin, which shows beta cells that are compensating. Diabetes is defined by high glucose.' },
        ],
      },
      {
        id: 'biochem-5-x2',
        conceptId: 'bio.diabetes-types',
        difficulty: 3,
        prompt: 'A dataset labels every participant diagnosed after age 30 as "type 2". One such participant is lean, has autoantibodies against beta-cell proteins, and has very low C-peptide. What is the problem with the label?',
        answer: 1,
        choices: [
          { text: 'There is none. Diabetes that starts in adulthood is type 2 by definition', explanation: 'The types are defined by mechanism, not by age. Type 1 can begin at any age.' },
          { text: 'The biology points to autoimmune loss of beta cells, so labeling by age misclassifies this participant and mixes mechanisms in the analysis', explanation: 'Correct. Autoantibodies indicate autoimmunity and low C-peptide indicates little remaining insulin production. Age at onset is a correlate of type, not its definition.' },
          { text: 'Low C-peptide proves severe insulin resistance, so the participant should be labeled "severe type 2"', explanation: 'C-peptide measures insulin production. Resistance with working beta cells would give high C-peptide, not low.' },
          { text: 'Autoantibodies are caused by high glucose, so they carry no information about type', explanation: 'These autoantibodies often appear years before glucose rises. They are markers of the immune attack, not a result of high glucose.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 6
  {
    id: 'biochem-6',
    strand: 'biochem',
    order: 6,
    tier: 'proficient',
    title: 'Misfolding and aggregation in neurodegeneration',
    minutes: 10,
    conceptIds: ['bio.aggregation', 'bio.ftd-proteinopathy'],
    summary: 'Misfolded proteins can assemble into oligomers and stable fibrils, and most FTD brains contain aggregates of tau or TDP-43, although how those aggregates relate to neuron loss is still debated.',
    body: [
      { type: 'h', text: 'From a misfolded chain to a fibril' },
      {
        type: 'p',
        text: 'Misfolded proteins expose sticky regions. If they escape chaperones and disposal, they bind each other and form a [[protein aggregate]]. Aggregation typically passes through stages.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'A single misfolded chain (a monomer).',
          '[[Oligomer]]s: small clusters of a few to a few dozen chains, still soluble.',
          '[[Amyloid]] fibrils: long, insoluble fibers in which chains stack as beta strands, like rungs on a ladder. The structure is extremely stable.',
          'Inclusions: deposits large enough to see in a cell under a microscope.',
        ],
      },
      {
        type: 'p',
        text: 'Timing follows a characteristic pattern. Forming the first stable nucleus is slow, so there is a lag. Once a nucleus exists it acts as a template, and growth is fast. Adding a small amount of pre-formed fibril, a "seed", removes the lag. Neurons are especially exposed: they do not divide and must last a lifetime, so they cannot dilute accumulated material by splitting it between daughter cells.',
      },
      { type: 'h', text: 'The FTD proteinopathies' },
      {
        type: 'p',
        text: 'Frontotemporal dementia ([[FTD]]) is a group of disorders in which neurons in the frontal and temporal lobes of the brain die, changing behavior, personality or language. The brain pathology is called [[FTLD]], and it is classified by which protein has aggregated.',
      },
      {
        type: 'table',
        head: ['Class', 'Aggregated protein', 'Normal role', 'Approximate share', 'Linked genes'],
        rows: [
          ['FTLD-tau', '[[Tau]]', 'Stabilizes microtubules, the internal tracks of the cell', 'A bit under half', 'MAPT'],
          ['FTLD-TDP', '[[TDP-43]]', 'Binds RNA in the nucleus and controls how it is processed', 'About half', 'GRN, C9orf72'],
          ['FTLD-FUS', '[[FUS]]', 'Another RNA-binding protein', 'A small remainder', 'Usually none identified'],
        ],
      },
      {
        type: 'p',
        text: 'In disease, tau carries excess phosphate groups, detaches from microtubules and forms filaments. TDP-43 leaves the nucleus and builds up in the cytoplasm, phosphorylated, tagged with ubiquitin and partly cut into fragments. Both form amyloid-like fibrils. Note that the mutated gene need not encode the aggregated protein: GRN mutations lead to TDP-43 aggregates.',
      },
      { type: 'h', text: 'What is not settled' },
      {
        type: 'note',
        kind: 'open-question',
        text: 'Are aggregates a cause of neuron loss, a consequence of it, or both? Two mechanisms are debated. Loss of function: the protein is no longer where it works (TDP-43 missing from the nucleus, tau off the microtubules). Toxic gain of function: aggregates, or the smaller oligomers, actively damage the cell. Both may operate, and their relative weight is unknown.',
      },
      {
        type: 'note',
        kind: 'open-question',
        text: '[[Prion-like spreading]] is the hypothesis that aggregates pass from cell to cell and seed misfolding of normal protein in the next cell. Experiments support it: aggregates placed into cultured cells or mouse brains induce new aggregates that appear in connected regions. Whether this drives progression in human disease is not established.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Finding aggregates in a diseased brain does not show that they killed the neurons. Autopsy is a snapshot of the end state, and the most visible deposit is not necessarily the most harmful species.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'FTD pathology is named for the aggregated protein: mostly TDP-43 or tau, occasionally FUS. That the aggregates are there is established. What they do is not.',
      },
    ],
    analogy: {
      text: 'Seeded aggregation behaves like corrupted state that replicates. One bad record acts as a template that converts each good record it touches into another bad one, so growth is slow until the first bad record exists and fast afterwards. Prion-like spreading extends this across a network: the corruption travels along existing connections from node to node.',
      breaksDown: 'Nothing is copied. A fibril does not contain instructions. It is a physical surface that newly arriving chains adopt the shape of on contact, and only chains of a compatible sequence can do so. The analogy also assumes that the corrupted records are the fault. In neurons that is exactly what is unproven: the damage may come from the protein missing from its normal job, and network spread has not been demonstrated in people.',
    },
    workedExample: {
      title: 'Three brains, three genes, two proteins',
      blocks: [
        {
          type: 'p',
          text: 'A brain bank holds tissue from three people who had FTD, each with a known genetic cause. Predict what staining for aggregated proteins will show.',
        },
        {
          type: 'table',
          head: ['Case', 'Genetic finding', 'Aggregates found', 'Class'],
          rows: [
            ['1', 'MAPT mutation changing one amino acid of tau', 'Tau filaments', 'FTLD-tau'],
            ['2', 'GRN mutation creating an early stop signal', 'TDP-43 in the cytoplasm', 'FTLD-TDP'],
            ['3', '[[C9orf72]] repeat expansion', 'TDP-43 in the cytoplasm', 'FTLD-TDP'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Case 1 is the direct one. The mutation is in the gene for tau, and the altered tau aggregates.',
            'Case 2 is indirect. No progranulin aggregates are found. The person makes about half the normal amount of normal progranulin, and a different protein, TDP-43, aggregates.',
            'Case 3 is also indirect. C9orf72 does not encode TDP-43. These brains show additional deposits of unusual small proteins produced from the repeat itself, alongside the TDP-43.',
            'Cases 2 and 3 share a class despite different genes. Different upstream causes converge on the same aggregated protein.',
          ],
        },
        {
          type: 'p',
          text: 'For analysis, this means gene and pathology are separate variables. Neither can be inferred from the clinical label "FTD" alone.',
        },
      ],
    },
    checks: [
      {
        id: 'biochem-6-c1',
        conceptId: 'bio.aggregation',
        difficulty: 1,
        prompt: 'What is an amyloid fibril?',
        answer: 2,
        choices: [
          { text: 'A small soluble cluster of a few misfolded chains', explanation: 'That describes an oligomer, an earlier and smaller stage.' },
          { text: 'A normal structural fiber that neurons use to transport cargo', explanation: 'That describes microtubules. Amyloid fibrils are abnormal assemblies of misfolded protein.' },
          { text: 'A long, insoluble and very stable fiber of protein chains stacked as beta strands', explanation: 'Correct. The regular stacking of beta strands is what defines [[amyloid]] and what makes it so hard to take apart.' },
          { text: 'A protein that has been tagged with ubiquitin and is waiting for the proteasome', explanation: 'Ubiquitin tagging is a disposal signal. Aggregates often carry ubiquitin, but the tag is not what makes something a fibril.' },
        ],
      },
      {
        id: 'biochem-6-c2',
        conceptId: 'bio.aggregation',
        difficulty: 2,
        prompt: 'In a test tube, a solution of a protein forms fibrils only after a long lag. Adding a trace of pre-formed fibrils of the same protein makes fibrils appear almost at once. Why?',
        answer: 0,
        choices: [
          { text: 'The slow step is forming the first stable nucleus, and the added fibrils provide ready-made templates', explanation: 'Correct. Seeds bypass nucleation, so growth by templating can begin immediately.' },
          { text: 'The added fibrils raise the total protein concentration enough to speed everything up', explanation: 'A trace of seed barely changes the concentration. Its effect comes from its structure, not its amount.' },
          { text: 'The added fibrils act as chaperones that fold the protein correctly', explanation: 'Seeds do the opposite: they recruit chains into the misfolded, stacked form.' },
          { text: 'The added fibrils are enzymes that cut the protein into fragments that aggregate faster', explanation: 'Fibrils have no cutting activity. They act as a surface that incoming chains adopt the shape of.' },
        ],
      },
      {
        id: 'biochem-6-c3',
        conceptId: 'bio.ftd-proteinopathy',
        difficulty: 2,
        prompt: 'Which two proteins account for the aggregates in the large majority of FTD brains?',
        answer: 3,
        choices: [
          { text: 'Progranulin and C9orf72 protein', explanation: 'These are encoded by genes that cause FTD when mutated, but they are not what aggregates. Both lead to TDP-43 pathology.' },
          { text: 'Insulin and glucagon', explanation: 'These are hormones of glucose regulation and are not involved in FTD pathology.' },
          { text: 'FUS and ubiquitin', explanation: 'FUS accounts for only a small fraction of cases, and ubiquitin is a tag found on aggregates, not the defining aggregated protein.' },
          { text: 'Tau and TDP-43', explanation: 'Correct. About half of cases are FTLD-TDP and a bit under half are FTLD-tau, with [[FUS]] making up most of the small remainder.' },
        ],
      },
      {
        id: 'biochem-6-c4',
        conceptId: 'bio.ftd-proteinopathy',
        difficulty: 2,
        prompt: 'A person with FTD carries a GRN mutation that halves progranulin production. Which aggregates would you expect in the affected brain regions?',
        answer: 1,
        choices: [
          { text: 'Progranulin, because the mutant protein misfolds', explanation: 'These mutations reduce the amount of progranulin. Little or no mutant protein is made, and progranulin is not what aggregates.' },
          { text: 'TDP-43', explanation: 'Correct. GRN mutations cause FTLD-TDP. The gene that is mutated and the protein that aggregates are different.' },
          { text: 'Tau, because all inherited FTD is a tau disease', explanation: 'Tau aggregates are expected with MAPT mutations. GRN and C9orf72 mutations give TDP-43 pathology.' },
          { text: 'None, because a shortage of a protein cannot lead to aggregation of anything', explanation: 'A shortage can impair clearance or other functions and so lead indirectly to another protein building up. The precise route from low progranulin to TDP-43 aggregates is still being worked out.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'biochem-6-x1',
        conceptId: 'bio.aggregation',
        difficulty: 3,
        prompt: 'In a fibril-formation assay, protein P alone shows a 12-hour lag before fibrils appear. With 1% pre-formed P fibrils added, the lag is under 1 hour. With 1% pre-formed fibrils of an unrelated protein Q added, the lag is 12 hours. What is the best interpretation?',
        answer: 3,
        choices: [
          { text: 'Any amyloid fibril speeds up aggregation of any protein', explanation: 'The Q result contradicts this. Q fibrils had no effect on P.' },
          { text: 'Seeding works by raising total protein concentration', explanation: 'Both additions raised the total protein by the same 1%, yet only one shortened the lag.' },
          { text: 'P fibrils contain an enzyme that Q fibrils lack', explanation: 'Nothing in the data requires an enzyme. A templating surface that fits P chains explains the result with fewer assumptions.' },
          { text: 'Nucleation is the slow step for P, and seeding depends on the seed matching the protein, so templating is specific', explanation: 'Correct. Matching seeds remove the lag, which locates the bottleneck at nucleation. Mismatched seeds do nothing, which shows that the template must be compatible with the incoming chains.' },
        ],
      },
      {
        id: 'biochem-6-x2',
        conceptId: 'bio.ftd-proteinopathy',
        difficulty: 3,
        prompt: 'A study of donated FTD brains finds that neurons with cytoplasmic TDP-43 inclusions have lost TDP-43 from the nucleus and contain wrongly processed RNAs. The authors conclude: "The inclusions are toxic and kill neurons, so dissolving them will stop the disease." What is the main flaw?',
        answer: 0,
        choices: [
          { text: 'The data fit loss of nuclear TDP-43 function at least as well as toxicity of the inclusions, and a snapshot cannot tell the two apart or show the order of events', explanation: 'Correct. Wrongly processed RNA is what you expect if [[TDP-43]] is missing from its normal job. Dissolving inclusions would not necessarily return the protein to the nucleus.' },
          { text: 'TDP-43 is not involved in FTD, so the inclusions must be an artifact', explanation: 'TDP-43 aggregates are the defining pathology in about half of FTD cases. The observation is sound. The inference is the problem.' },
          { text: 'Inclusions are always protective, so the conclusion has the direction backwards', explanation: 'That replaces one unproven claim with another. Whether inclusions are harmful, protective or neutral is part of what is unsettled.' },
          { text: 'RNA processing happens in the cytoplasm, so nuclear loss of TDP-43 cannot affect it', explanation: 'The processing that TDP-43 controls takes place in the nucleus, which is exactly why its absence there matters.' },
        ],
      },
    ],
  },
];
