// Question bank. Format: [question, [correctAnswer, wrong, wrong, wrong], explanation]
// The correct answer is always listed FIRST here; the game shuffles the order.
// Add more questions to any subject (or add a new subject) and the site picks them up automatically.
window.SUBJECTS = [
  {
    id: "apush", name: "AP U.S. History", short: "APUSH", hue: 12,
    qs: [
      ["The Proclamation of 1763 was issued by Britain primarily to:", ["Restrict colonial settlement west of the Appalachians", "Impose a tax on printed materials", "Grant colonies the right to self-government", "End the importation of enslaved people"], "After the French and Indian War, Britain tried to avoid costly conflicts with Native Americans by closing western lands to settlers."],
      ["Marbury v. Madison (1803) established the principle of:", ["Judicial review", "Executive privilege", "Nullification", "Implied powers"], "Chief Justice Marshall asserted that courts can strike down laws that conflict with the Constitution."],
      ["The Missouri Compromise (1820) did which of the following?", ["Admitted Missouri as a slave state and Maine as a free state", "Banned slavery in all western territories", "Allowed popular sovereignty in Kansas", "Ended the domestic slave trade"], "It also banned slavery north of the 36°30′ line in the rest of the Louisiana Territory, preserving the Senate balance."],
      ["The Chinese Exclusion Act of 1882 was significant because it was the first U.S. law to:", ["Bar immigration based on a specific nationality or ethnic group", "Establish literacy tests for immigrants", "Create a national quota system", "Grant citizenship to immigrants' children"], "It reflected rising nativism in the Gilded Age and set a precedent for later restrictions."],
      ["Gilded Age business leaders often used Social Darwinism to:", ["Justify economic inequality and oppose government regulation", "Promote labor unions", "Support progressive taxation", "Argue for trust-busting"], "Applying \"survival of the fittest\" to society supported laissez-faire ideas."],
      ["The Truman Doctrine (1947) pledged the U.S. to:", ["Support nations resisting communist takeover", "Rebuild Japan's economy", "Create a nuclear test-ban treaty", "Withdraw from European affairs"], "It began with aid to Greece and Turkey and became a cornerstone of containment."],
      ["A major cause of the Great Migration (1910s–1970) was:", ["Black Southerners seeking jobs and relief from Jim Crow", "The end of Reconstruction", "Land grants in the Great Plains", "Federal relocation programs"], "Industrial jobs in northern cities and southern segregation and violence pushed millions to move."],
      ["Gibbons v. Ogden (1824) strengthened the power of:", ["Congress to regulate interstate commerce", "States to tax federal institutions", "The president to veto legislation", "The Court to declare war"], "The Court ruled that the Commerce Clause gave federal law priority over a state-granted steamboat monopoly."]
    ]
  },
  {
    id: "bio", name: "AP Biology", short: "AP Bio", hue: 150,
    qs: [
      ["Which organelle is the main site of ATP production through aerobic respiration?", ["Mitochondrion", "Golgi apparatus", "Lysosome", "Ribosome"], "The electron transport chain on the inner mitochondrial membrane drives most ATP synthesis."],
      ["Enzymes speed up reactions by:", ["Lowering the activation energy", "Raising the temperature of the reaction", "Changing the free-energy of products", "Being consumed in the reaction"], "Enzymes stabilize the transition state; they do not change ΔG and are not used up."],
      ["Crossing over occurs during which phase of meiosis?", ["Prophase I", "Metaphase II", "Anaphase II", "Telophase I"], "Homologous chromosomes pair up (synapsis) and exchange segments in prophase I, increasing genetic variation."],
      ["In a population in Hardy-Weinberg equilibrium, p = 0.7. What is the frequency of heterozygotes?", ["0.42", "0.09", "0.49", "0.21"], "q = 0.3, so 2pq = 2(0.7)(0.3) = 0.42."],
      ["Which molecule delivers amino acids to the ribosome during translation?", ["tRNA", "mRNA", "rRNA", "DNA polymerase"], "Each tRNA's anticodon pairs with an mRNA codon while carrying the matching amino acid."],
      ["Water's high cohesion is the result of:", ["Hydrogen bonding between water molecules", "Ionic bonds between H and O", "Nonpolar covalent bonds", "Van der Waals forces with lipids"], "Polar water molecules form hydrogen bonds, which also explains surface tension and transport in xylem."],
      ["A competitive inhibitor decreases enzyme activity by:", ["Binding to the active site", "Binding to an allosteric site", "Denaturing the enzyme permanently", "Increasing substrate concentration"], "It competes with the substrate; adding more substrate can overcome its effect."],
      ["The light-dependent reactions of photosynthesis take place in the:", ["Thylakoid membranes", "Stroma", "Outer chloroplast membrane", "Cytosol"], "Photosystems and the electron transport chain are embedded in the thylakoid membrane; the Calvin cycle occurs in the stroma."]
    ]
  },
  {
    id: "calc", name: "AP Calculus AB", short: "AP Calc AB", hue: 215,
    qs: [
      ["If f(x) = x³ sin x, then f′(x) =", ["3x² sin x + x³ cos x", "3x² cos x", "x³ cos x − 3x² sin x", "3x² sin x − x³ cos x"], "Product rule: (x³)′ sin x + x³ (sin x)′."],
      ["∫₀² 3x² dx =", ["8", "4", "12", "6"], "An antiderivative is x³, so 2³ − 0³ = 8."],
      ["lim (x→0) sin(x)/x =", ["1", "0", "∞", "Does not exist"], "This is a fundamental limit; it follows from the squeeze theorem."],
      ["d/dx [e^(2x)] =", ["2e^(2x)", "e^(2x)", "2x·e^(2x−1)", "e^(2x)/2"], "Chain rule: derivative of the outside is e^(2x), times the inside's derivative 2."],
      ["The function f(x) = x³ − 3x has a local minimum at x =", ["1", "−1", "0", "3"], "f′(x) = 3x² − 3 = 0 at x = ±1. Since f″(x) = 6x, f″(1) > 0, so x = 1 is a local minimum."],
      ["For f(x) = x² on [0, 4], the value c guaranteed by the Mean Value Theorem is:", ["2", "1", "4", "√2"], "Average rate = (16 − 0)/4 = 4. Setting f′(c) = 2c = 4 gives c = 2."],
      ["∫ cos x dx =", ["sin x + C", "−sin x + C", "cos x + C", "−cos x + C"], "The derivative of sin x is cos x."],
      ["A particle's position is s(t) = t³ − 6t². For t > 0, the particle is at rest when t =", ["4", "2", "6", "3"], "v(t) = 3t² − 12t = 3t(t − 4), which equals 0 at t = 0 and t = 4."]
    ]
  },
  {
    id: "psych", name: "AP Psychology", short: "AP Psych", hue: 290,
    qs: [
      ["After conditioning, Pavlov's bell served as a:", ["Conditioned stimulus", "Unconditioned stimulus", "Unconditioned response", "Negative reinforcer"], "A formerly neutral stimulus that now triggers a learned response is a conditioned stimulus."],
      ["Which brain structure is most associated with forming new explicit memories?", ["Hippocampus", "Cerebellum", "Amygdala", "Medulla"], "Damage to the hippocampus can cause anterograde amnesia."],
      ["Which research method is the only one that can demonstrate cause and effect?", ["An experiment with random assignment", "A correlational study", "A case study", "Naturalistic observation"], "Random assignment and manipulating an independent variable allow causal conclusions."],
      ["Object permanence develops during Piaget's:", ["Sensorimotor stage", "Preoperational stage", "Concrete operational stage", "Formal operational stage"], "Infants learn that objects continue to exist even when out of sight."],
      ["Confirmation bias is the tendency to:", ["Favor information that supports existing beliefs", "Overestimate how well we know others", "Blame situations rather than people", "Remember the first and last items in a list"], "People seek out and interpret evidence in ways that confirm what they already think."],
      ["A slot machine pays out on which schedule of reinforcement?", ["Variable-ratio", "Fixed-ratio", "Variable-interval", "Fixed-interval"], "Unpredictable payoffs after a varying number of responses produce high, steady response rates."],
      ["The case of Phineas Gage suggested that frontal lobe damage can alter:", ["Personality and impulse control", "Vision", "Balance", "Breathing"], "His injury was linked to dramatic changes in judgment and personality."],
      ["Cognitive dissonance theory states that people are motivated to:", ["Reduce discomfort caused by inconsistent beliefs and actions", "Conform to a majority opinion", "Obey authority figures", "Attribute others' behavior to disposition"], "Festinger proposed that we change attitudes or behavior to restore consistency."]
    ]
  },
  {
    id: "chem", name: "AP Chemistry", short: "AP Chem", hue: 35,
    qs: [
      ["Which element has the highest electronegativity?", ["Fluorine", "Oxygen", "Chlorine", "Nitrogen"], "Electronegativity increases across a period and up a group, peaking at fluorine."],
      ["How many moles are in 36 g of H₂O? (molar mass ≈ 18 g/mol)", ["2.0", "0.5", "18", "648"], "36 g ÷ 18 g/mol = 2.0 mol."],
      ["For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), increasing the pressure by decreasing volume will:", ["Shift the equilibrium toward products", "Shift the equilibrium toward reactants", "Have no effect", "Change the value of K"], "The product side has fewer moles of gas (2 vs 4). K depends only on temperature."],
      ["What is the pH of a 0.010 M HCl solution?", ["2", "1", "12", "0.01"], "HCl is a strong acid: [H⁺] = 10⁻² M, so pH = 2."],
      ["Atomic radius generally ________ from left to right across a period.", ["Decreases", "Increases", "Stays the same", "Doubles"], "Increasing nuclear charge pulls the electrons closer while the shielding stays similar."],
      ["The strongest intermolecular force in pure liquid water is:", ["Hydrogen bonding", "London dispersion", "Ion-dipole", "Metallic bonding"], "O–H bonds make water molecules form hydrogen bonds, giving it a high boiling point."],
      ["In a redox reaction, oxidation is the:", ["Loss of electrons", "Gain of electrons", "Gain of protons", "Loss of neutrons"], "Remember OIL RIG: Oxidation Is Loss, Reduction Is Gain."],
      ["An exothermic reaction has which of the following?", ["ΔH < 0", "ΔH > 0", "ΔS < 0 always", "ΔG > 0 always"], "Energy is released to the surroundings, so enthalpy change is negative."]
    ]
  },
  {
    id: "gov", name: "AP U.S. Government", short: "AP Gov", hue: 350,
    qs: [
      ["In Federalist No. 10, James Madison argued that a large republic would:", ["Help control the effects of factions", "Eliminate political parties", "Require a stronger executive", "Protect state sovereignty"], "A large, diverse republic makes it harder for any single faction to dominate."],
      ["The Equal Protection Clause is found in which amendment?", ["14th", "1st", "10th", "19th"], "The 14th Amendment (1868) forbids states from denying anyone equal protection of the laws."],
      ["McCulloch v. Maryland (1819) held that:", ["States cannot tax the national bank", "Congress cannot create a national bank", "The Court has no power over states", "Federal law is limited to enumerated powers only"], "The Court upheld implied powers (Necessary and Proper Clause) and national supremacy."],
      ["Under the Constitution, the power to declare war belongs to:", ["Congress", "The president", "The Supreme Court", "The Joint Chiefs of Staff"], "The president is commander in chief, but Article I gives Congress the power to declare war."],
      ["The doctrine of selective incorporation applies the Bill of Rights to the states through the:", ["Due Process Clause of the 14th Amendment", "Supremacy Clause", "Commerce Clause", "Elastic Clause"], "Through Supreme Court cases, most protections have been made binding on state governments."],
      ["Divided government occurs when:", ["The president's party does not control at least one chamber of Congress", "Congress and the courts disagree", "States oppose the federal government", "A party has fewer than 60 Senate seats"], "It often leads to gridlock and compromise."],
      ["In the Senate, a filibuster can be ended by:", ["Cloture, requiring 60 votes", "A simple majority vote of 51", "A presidential order", "A ruling from the Supreme Court"], "Cloture limits debate and typically requires three-fifths of the Senate."],
      ["Block grants differ from categorical grants because they:", ["Give states broad discretion in how funds are spent", "Require matching state funds", "Can only be used for a single purpose", "Are awarded by competition"], "Block grants cover a general policy area and come with fewer strings attached."]
    ]
  }
];
