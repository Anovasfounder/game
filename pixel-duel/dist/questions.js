// Each row holds a prompt, its correct answer, three distractors and a short explanation.
(() => {
  const bank = {};
  function add(grade, subject, difficulty, rows) {
    bank[[grade, subject, difficulty]] = rows.trim().split('\n').map(row => row.trim().split('|'));
  }

  add(9, 'Science', 'Easy', `
What is the SI unit of force?|Newton|Joule|Watt|Pascal|One newton accelerates a mass of 1 kg at 1 m/s².
Which cell structure contains most of its genetic material in a plant?|Nucleus|Vacuole|Cell wall|Cytoplasm|Chromosomes inside the nucleus carry most of a plant cell’s DNA.
Which change turns a solid directly into gas?|Sublimation|Melting|Freezing|Condensation|During sublimation a solid enters the gas phase directly.
Which tissue carries water up a plant?|Xylem|Phloem|Epidermis|Collenchyma|Water and dissolved minerals move upwards through xylem.
Which quantity has both magnitude and direction?|Velocity|Speed|Mass|Temperature|Velocity describes speed together with direction.`);
  add(9, 'Science', 'Medium', `
An object travels 60 m in 12 s. What is its average speed?|5 m/s|12 m/s|48 m/s|72 m/s|Average speed equals total distance divided by time.
Which mixture scatters a beam of light most visibly?|Diluted milk|Salt solution|Sugar solution|Distilled water|Milk is a colloid whose particles scatter light.
Which organelle packages proteins for transport?|Golgi apparatus|Ribosome|Nucleus|Chloroplast|The Golgi apparatus modifies and packages proteins into vesicles.
A 2 kg object moves at 3 m/s. What is its momentum?|6 kg m/s|1 kg m/s|5 kg m/s|9 kg m/s|Momentum is mass multiplied by velocity.
Why does evaporation cool the remaining liquid?|Faster particles escape|Slower particles escape|Air adds heat|Liquid gains particles|Escaping particles carry away above-average kinetic energy.`);
  add(9, 'Science', 'Hard', `
A 3 kg trolley speeds up from 2 to 8 m/s in 3 s. Find its net force.|6 N|18 N|8 N|3 N|Acceleration is 6 ÷ 3 = 2 m/s², so force is 3 × 2 = 6 N.
A ball is thrown upwards. What happens to its acceleration at the top, ignoring air?|It still points down|It becomes zero|It reverses upwards|It points sideways|Gravity acts downwards even at the instant the velocity is zero.
Two samples contain atoms with equal proton counts but different masses. What are they?|Isotopes|Isobars|Different elements|Identical ions only|Isotopes share an atomic number and differ in neutron count.
A person carries a bag horizontally at constant height. What work does gravity do on it?|Zero|Positive throughout|Negative throughout|Equal to its weight|The displacement is perpendicular to the gravitational force.
A cell is placed in a concentrated salt solution. Why does it shrink?|Water leaves by osmosis|Salt leaves the cell|Proteins dissolve|Water enters the cell|Net water movement is towards the more concentrated external solution.`);

  add(10, 'Science', 'Easy', `
Which gas do plants take in for photosynthesis?|Carbon dioxide|Oxygen|Hydrogen|Nitrogen|Plants use carbon dioxide and water to make carbohydrates.
Which mirror is commonly used in vehicle rear-view mirrors for a wide field of view?|Convex|Concave|Plane only|Parabolic concave|A convex mirror forms an upright, diminished image over a wide field.
Which substance turns blue litmus red?|Dilute acid|Soap solution|Pure water|Baking soda solution|Acids turn blue litmus red.
Which part of the eye regulates the size of the pupil?|Iris|Retina|Cornea|Optic nerve|Muscles in the iris change the pupil diameter.
Which instrument measures electric current?|Ammeter|Voltmeter|Thermometer|Barometer|An ammeter is connected in series to measure current.`);
  add(10, 'Science', 'Medium', `
A 6 Ω resistor has 12 V across it. What current flows?|2 A|6 A|18 A|72 A|Ohm’s law gives I = V/R = 12/6.
What gas forms when zinc reacts with dilute hydrochloric acid?|Hydrogen|Chlorine|Oxygen|Carbon dioxide|Zinc displaces hydrogen from the acid to form zinc chloride and hydrogen.
Which blood vessel carries oxygen-rich blood from the lungs to the heart?|Pulmonary vein|Pulmonary artery|Vena cava|Renal vein|The pulmonary veins bring oxygenated blood into the left atrium.
What image does a convex lens form for an object beyond 2F?|Real, inverted, smaller|Virtual, upright, larger|Real, upright, larger|Virtual, inverted, equal|The image forms between F and 2F on the opposite side.
Which process keeps chromosome number constant when gametes form and fuse?|Meiosis halves the number|Mitosis halves the number|Fertilisation halves it|Meiosis doubles it|Meiosis produces haploid gametes, and fusion restores the diploid number.`);
  add(10, 'Science', 'Hard', `
Two 6 Ω resistors in parallel join a 3 Ω resistor in series. What is the total resistance?|6 Ω|9 Ω|12 Ω|15 Ω|The parallel pair is 3 Ω. Adding the series resistor gives 6 Ω.
A wire is stretched to twice its length at constant volume and resistivity. How does resistance change?|It quadruples|It doubles|It halves|It stays constant|Its area halves as its length doubles, so R = ρL/A increases fourfold.
Two heterozygous tall pea plants are crossed. What fraction of offspring is expected to be short?|One quarter|One half|Three quarters|All|Tt × Tt gives TT, Tt, Tt and tt. Only tt is short.
A basic solution changes from pH 11 to pH 9. What happens to its hydrogen ion concentration?|It increases 100-fold|It decreases 100-fold|It doubles|It stays constant|Each unit drop in pH represents a tenfold rise in hydrogen ion concentration.
A student sees nearby objects clearly but distant objects look blurred. Which lens and reason fit?|Concave, to diverge rays|Convex, to diverge rays|Plane, to focus rays|Concave, to converge rays|A diverging lens shifts the focus of a myopic eye back onto its retina.`);

  add(9, 'Maths', 'Easy', `
Which number is irrational?|√3|0.75|−4|22/7|Three is not a perfect square, so its square root is irrational.
What is the degree of 5x³ + 2x − 7?|3|5|2|7|The highest nonzero power of x is three.
Where does the point (0, 4) lie?|On the y-axis|On the x-axis|At the origin|In quadrant IV|Every point with x-coordinate zero lies on the y-axis.
What is the sum of the interior angles of a triangle?|180°|90°|270°|360°|The three interior angles together form a straight angle.
Which point is the origin?| (0, 0)|(1, 1)|(0, 1)|(1, 0)|Both coordinate axes meet at (0, 0).`);
  add(9, 'Maths', 'Medium', `
If p(x) = x² − 4x + 3, what is p(2)?|−1|1|3|−3|Substitution gives 4 − 8 + 3 = −1.
A triangle has sides 3, 4 and 5 cm. What is its area?|6 cm²|12 cm²|10 cm²|7 cm²|Its perpendicular sides are 3 and 4 cm, so its area is half their product.
Which expression is equal to (a − b)²?|a² − 2ab + b²|a² − b²|a² + 2ab + b²|a² + b²|Expanding (a − b)(a − b) gives two negative cross terms.
Which quadrant contains (−4, 3)?|II|I|III|IV|Quadrant II has negative x and positive y.
A chord is bisected at right angles by a line. Where must that line pass?|The circle’s centre|Every point on the circle|A tangent point only|Neither semicircle|The perpendicular bisector of a chord passes through the centre.`);
  add(9, 'Maths', 'Hard', `
What is the remainder when x³ − 2x + 5 is divided by x − 2?|9|5|1|13|By the remainder theorem, evaluate at 2 to get 8 − 4 + 5 = 9.
A triangle has sides 5, 5 and 6 cm. Find its area.|12 cm²|15 cm²|24 cm²|18 cm²|Its altitude bisects the base into halves of 3 cm. The altitude is 4 cm.
A cone and cylinder have equal base radii and heights. What fraction of their total volume is the cone?|One quarter|One third|One half|Two thirds|The cylinder has three times the cone’s volume, giving four equal parts altogether.
A cyclic quadrilateral has one angle of 112°. Find its opposite angle.|68°|78°|112°|56°|Opposite angles in a cyclic quadrilateral sum to 180°.
Which point on 2x + 3y = 12 also lies on y = x − 1?|(3, 2)|(2, 1)|(4, 3)|(0, 4)|Substitution gives 2x + 3(x − 1) = 12, so x = 3 and y = 2.`);

  add(10, 'Maths', 'Easy', `
What is the common difference of 4, 7, 10, 13, …?|3|4|7|6|Subtract any term from the next to get three.
What is sin 30°?|1/2|√3/2|1|0|In a 30°–60°–90° triangle the side opposite 30° is half the hypotenuse.
What is the HCF of 18 and 24?|6|3|12|72|Six is the largest positive integer dividing both numbers.
A fair die is rolled once. What is the probability of a six?|1/6|1/3|1/2|5/6|Exactly one of six equally likely faces shows six.
How many tangents can be drawn to a circle at a point on it?|One|Two|Zero|Infinitely many|The unique tangent is perpendicular to the radius at that point.`);
  add(10, 'Maths', 'Medium', `
What is the distance between (1, 2) and (4, 6)?|5|7|4|3|The differences are 3 and 4, giving √(9 + 16) = 5.
The roots of x² − 5x + 6 are 2 and which other number?|3|−3|−2|6|The quadratic factors as (x − 2)(x − 3).
Find the tenth term of the sequence 2, 5, 8, …|29|30|32|27|The tenth term is 2 + 9 × 3.
What is the midpoint of (−2, 4) and (6, 8)?|(2, 6)|(4, 4)|(2, 4)|(4, 6)|Average each pair of corresponding coordinates.
If tan θ = 3/4 and θ is acute, what is sin θ?|3/5|4/5|4/3|5/3|A triangle with legs 3 and 4 has hypotenuse 5.`);
  add(10, 'Maths', 'Hard', `
What value of k makes x² − 6x + k = 0 have equal roots?|9|3|6|36|Equal roots require the discriminant 36 − 4k to equal zero.
Two similar triangles have areas in the ratio 9:25. What is their corresponding side ratio?|3:5|9:25|81:625|4:5|The area ratio is the square of the corresponding side ratio.
How many terms of 3, 7, 11, … sum to 210?|10|9|11|12|The first 10 terms end at 39. Their sum is 10(3 + 39)/2 = 210.
A point is 13 cm from a circle’s centre. Its tangent segment is 12 cm. Find the radius.|5 cm|1 cm|7 cm|11 cm|The radius and tangent meet at right angles, so r² = 13² − 12² = 25.
Two fair dice are rolled. What is the probability of a sum of 9?|1/9|1/6|1/12|1/4|Four ordered outcomes out of 36 give a sum of nine.`);

  // Social science question sets
  add(9, 'History', 'Easy', `
Which fortress-prison was stormed in Paris in July 1789?|Bastille|Versailles|Louvre|Tuileries|The storming of the Bastille became a symbol of the French Revolution.
Which estate in pre-revolutionary France included peasants?|Third Estate|First Estate|Second Estate|Royal Household|Commoners from peasants to merchants belonged to the Third Estate.
Who ruled Russia as Tsar when the 1917 revolutions began?|Nicholas II|Alexander I|Peter I|Ivan IV|Nicholas II abdicated during the February Revolution.
Who led the Bolsheviks in Russia’s October Revolution?|Vladimir Lenin|Louis XVI|Otto von Bismarck|Giuseppe Mazzini|Lenin led the Bolshevik Party during its seizure of power.
What is pastoralism?|Herding animals for a livelihood|Building ships|Printing books|Mining iron ore|Pastoral communities depend on livestock and often move to find pasture.`);
  add(9, 'History', 'Medium', `
What were soviets during the Russian Revolution?|Councils of workers and soldiers|Royal courts|Foreign banks|Church estates|Soviets organised representatives of workers and soldiers.
Which demand did the French Third Estate make about voting in the Estates-General?|One vote per member|One vote per estate|Two votes per noble|Only clergy could vote|Individual voting would give the numerous Third Estate more influence.
Why did colonial foresters favour plantations of a single species?|To supply predictable commercial timber|To protect every forest species|To expand village grazing rights|To restore shifting cultivation|Uniform plantations made timber production easier to plan and harvest.
What was the Weimar Republic?|Germany’s post-World War I republic|An Italian monarchy|A Russian workers’ council|A French royal estate|Germany adopted a republican constitution after World War I.
Why did many pastoral groups move seasonally?|To reach fresh pasture and water|To avoid all markets|To build permanent factories|To stop animals grazing|Seasonal movement matched livestock needs to changes in grass and water.`);
  add(9, 'History', 'Hard', `
Why did rising bread prices deepen unrest in eighteenth-century France?|Wages failed to keep up with food costs|The nobility paid all taxes|Peasants stopped eating grain|Bread became an imported luxury|Many households spent much of their income on bread and could buy less.
How did fencing grazing lands affect mobile herders?|It interrupted seasonal migration routes|It opened unlimited pastures|It increased access to commons|It removed colonial taxes|Restricted access made it harder to reach traditional grazing grounds.
Which event distinguished Russia’s February Revolution from its October Revolution?|The Tsar abdicated in February|The Bolsheviks seized power in February|The monarchy returned in October|The Tsar became premier in October|February ended tsarist rule. October brought the Bolsheviks to power.
Why did the worldwide depression undermine confidence in the Weimar Republic?|Economic distress and unemployment deepened|German factories faced a labour shortage|All debts were forgiven|The monarchy gained tax powers|Unemployment and financial crisis eroded support for democratic institutions.
Why did colonial restrictions on shifting cultivation cause displacement?|Communities lost access to rotational fields|All cultivators preferred plantations|Forest produce became unlimited|Officials paid every family a pension|Restrictions denied cultivators the forest plots used in their rotational farming cycle.`);

  add(10, 'History', 'Easy', `
Who led the Salt March to Dandi in 1930?|Mahatma Gandhi|Jawaharlal Nehru|B. R. Ambedkar|Subhas Chandra Bose|Gandhi led the march to challenge British salt laws.
Who founded Young Italy?|Giuseppe Mazzini|Otto von Bismarck|Napoleon Bonaparte|Metternich|Mazzini founded Young Italy to promote a united republican Italy.
Which city hosted the 1815 congress that redrew Europe after Napoleon’s defeat?|Vienna|Berlin|Paris|Rome|The Congress of Vienna sought to restore the European balance of power.
What did the spinning wheel symbolise in India’s national movement?|Self-reliance|Colonial taxation|Railway construction|Overseas conquest|Spinning encouraged locally made cloth and reduced reliance on imported textiles.
Which material did early European movable-type printers reuse to form new pages?|Individual pieces of type|Stone monuments|Whole handwritten books|Copper coins|A printer could rearrange individual letters to compose fresh pages.`);
  add(10, 'History', 'Medium', `
What did satyagraha emphasise?|Truth and nonviolent resistance|Secret military rule|Hereditary power|Press censorship|Gandhi described satyagraha as the force of truth expressed through nonviolence.
Which state led German unification under Bismarck?|Prussia|Bavaria|Saxony|Hanover|Prussia supplied the government and military power behind unification.
Which colonial law allowed detention without trial in British India in 1919?|Rowlatt Act|Salt Act|Pitt’s India Act|Charter Act of 1813|The Rowlatt Act expanded powers of detention and provoked nationwide protest.
What did the term indentured labour describe?|Labour bound by a contract for a set term|Voluntary work for one evening|A permanent seat in Parliament|An inheritance tax|Indentured workers signed contracts specifying a period of labour.
Why did print help reformers reach wider audiences?|Many copies could circulate at lower cost|Every reader owned a press|It replaced every spoken language|It ended disagreement|Reproducible texts helped ideas circulate among larger reading publics.`);
  add(10, 'History', 'Hard', `
Why was salt an effective focus for civil disobedience?|Its tax affected people across social groups|Only merchants used it|It was imported exclusively|It had no colonial regulation|Salt was an everyday necessity, making the tax widely felt.
What economic barrier did the Zollverein primarily reduce?|Customs duties between member states|All ocean transport costs|All European income taxes|Prices set by printers|The customs union reduced internal trade barriers across German states.
Which action best illustrates civil disobedience during the Salt Satyagraha?|Making salt in defiance of the law|Avoiding imported cloth only|Petitioning for a new tax|Leaving a school voluntarily|Openly breaking the salt law distinguished civil disobedience from withdrawal of cooperation alone.
Why did some industrialists retain hand labour alongside machines in nineteenth-century Britain?|Labour could suit varied seasonal demand|Every machine was illegal|Machines always needed more land|Workers accepted no wages|Hiring workers could be flexible and economical for seasonal or varied orders.
Why did different social groups sometimes understand swaraj differently?|Their experiences and demands differed|There was only one local concern|All groups paid identical taxes|They used no political symbols|Workers, peasants and merchants could attach different hopes to self-rule.`);

  add(9, 'Economics', 'Easy', `
Which is fixed capital on a farm?|Tractor|Seed|Fertiliser|Diesel|A tractor can be used in production for several years.
Which is an example of working capital?|Raw cotton|Factory building|Power loom|Warehouse|Raw cotton is used up or transformed during production.
Which activity belongs to the primary sector?|Fishing|Banking|Teaching|Weaving cloth|Fishing obtains a product directly from nature.
What does literacy broadly mean?|Ability to read and write with understanding|Owning a book|Completing a degree|Speaking three languages|Literacy requires reading and writing with understanding.
Which is a food crop?|Wheat|Jute|Rubber|Cotton|Wheat grain is a staple food.`);
  add(9, 'Economics', 'Medium', `
What is multiple cropping?|Growing more than one crop on a field in a year|Growing a crop only once|Giving a farm two names|Using only imported seed|Successive crops raise annual output from the same piece of land.
Which investment most directly develops human capital?|Training workers|Buying empty land|Storing coins|Closing a school|Training improves skills and can raise productivity.
When does seasonal unemployment occur?|Work is available only during part of the year|Workers hold two steady jobs|Every worker changes jobs daily|A factory operates continuously|Some workers find jobs only in busy seasons such as harvest.
Which best describes food security?|Reliable access to sufficient nutritious food|Growing a single cash crop|Keeping all food in one city|Importing every food item|Food security requires availability, access and affordability over time.
Why does the government hold a buffer stock of grain?|To supply grain in shortages and through distribution|To stop all private farming|To export every harvest|To increase spoilage|Stored grain supports public distribution and helps meet emergencies.`);
  add(9, 'Economics', 'Hard', `
Six family members farm land that four could cultivate with the same output. What is illustrated?|Disguised unemployment|Full employment|Seasonal migration only|A labour shortage|Some workers add no extra output even though they appear employed.
Food is available in local shops but some families go hungry. Which condition is most clearly missing?|Economic access|Local availability|A market location|The presence of grain|Households need sufficient income or other means to obtain food.
Which change raises output per hectare without increasing the area cultivated?|Improved irrigation and crop management|Buying a second field only|Selling the crop later|Changing the farm’s name|Better inputs and methods can improve yield from the existing land.
Why can ill health perpetuate poverty?|It can cut earnings and raise expenses|It guarantees a wage rise|It eliminates medical costs|It increases working time|Loss of work and medical bills can reduce the resources available to a household.
Two villages have the same average income. Why might poverty levels differ?|Income may be distributed differently|Averages fix every household’s income|Both must have equal populations|No household can earn below average|An average can hide how many households receive very low incomes.`);

  add(10, 'Economics', 'Easy', `
How is per capita income calculated?|Total income divided by population|Population divided by income|Total income times population|Savings divided by prices|Per capita income is income per person in the population.
Which activity belongs to the tertiary sector?|Transporting goods|Growing cotton|Mining coal|Making steel|Transport provides a service supporting production and exchange.
What is collateral for a loan?|An asset pledged as security|The loan’s interest rate|A lender’s shop sign|The borrower’s wage slip only|The lender can claim the pledged asset if the borrower defaults under the agreement.
Which is an example of formal credit?|A bank loan|A loan from a trader|An advance from a moneylender|A loan from a relative|Banks are regulated institutions in the formal credit sector.
What does GDP measure?|Value of final goods and services produced domestically|Value of all assets ever owned|Only government tax income|Only the number of workers|GDP measures domestic final production over a specified period.`);
  add(10, 'Economics', 'Medium', `
Why are intermediate goods generally excluded from GDP when final goods are counted?|To avoid double counting|They have no price|They are always imported|They are illegal to sell|Their value is already included in the final product.
Which is a non-income goal of development?|Equal treatment|Higher wages|Larger profits|Greater sales revenue|Equal treatment concerns dignity and rights beyond money income.
How does money simplify barter?|It removes the need for a double coincidence of wants|It requires identical needs|It stops all trade|It fixes every price forever|People can sell for money and use it later to buy what they need.
Who owns and controls production in more than one country?|A multinational corporation|A village cooperative only|A domestic retailer by definition|A central bank by definition|A multinational corporation operates or controls production across countries.
Which is an example of public sector production?|A government-owned railway service|A family-run shop|A privately owned mill|A partnership of two tailors|The public sector includes enterprises owned by government.`);
  add(10, 'Economics', 'Hard', `
A mill sells flour for ₹40 and a baker sells the bread made from it for ₹70. What final value counts here?|₹70|₹110|₹40|₹30|The flour is an intermediate input whose value is included in the final bread price.
A higher-income region has worse health outcomes than a lower-income one. What follows?|Income alone cannot measure all development|Health always falls as income rises|Per capita income has no uses|Both regions must have equal services|Health depends on factors such as access to care, sanitation and nutrition.
When can a loan leave a farmer in a debt trap?|A crop fails and repayment requires another loan|A good harvest covers all dues|The lender forgives the entire balance|Farm profits exceed all costs|New borrowing to service old debt can deepen the burden.
A factory makes components in one country and assembles products in another. What does this illustrate?|Global integration of production|Complete national self-sufficiency|An end to foreign investment|Purely local barter|Production stages are linked across national borders.
Why can public spending on education support long-term development?|It expands skills and opportunities|It guarantees identical earnings|It immediately removes every inequality|It makes health services unnecessary|Education improves capabilities and can widen future employment choices.`);
  add(9, 'Geography', 'Easy', `
Which latitude passes through central India?|Tropic of Cancer|Equator|Arctic Circle|Tropic of Capricorn|The Tropic of Cancer crosses India at about 23.5° N.
Which mountain range forms India’s northern boundary?|Himalayas|Aravallis|Vindhyas|Satpuras|The Himalayas extend along the country’s northern frontier.
What is the usual term for the seasonal reversal of winds?|Monsoon|Cyclone|Land breeze|Trade route|Monsoon winds reverse direction with the change of season.
Which sea lies west of the Indian mainland?|Arabian Sea|Red Sea|Andaman Sea|Caspian Sea|The western coast of the Indian mainland faces the Arabian Sea.
Which river drains into the Arabian Sea?|Narmada|Ganga|Mahanadi|Godavari|The Narmada flows west into the Gulf of Khambhat.`);
  add(9, 'Geography', 'Medium', `
Which landform is made of newer river deposits in the northern plains?|Khadar|Bhangar|Bhabar|Deccan Trap|Khadar is newer alluvium renewed by floods.
Which range receives heavy rain on its western slopes from the Arabian Sea branch of the monsoon?|Western Ghats|Eastern Ghats|Aravallis|Vindhyas|Moist air rises over the western slopes, cools and releases rain.
What helps many Himalayan rivers flow throughout the year?|Snowmelt and rainfall|Tides alone|Underground tides|Rainfall in winter only|Both snowmelt and rainfall feed these perennial rivers.
Why does India use a standard meridian?|To keep a common official time|To mark its northern edge|To divide its climate zones|To fix river boundaries|A single reference longitude keeps official clocks consistent across India.
Which vegetation is adapted to the tidal Sundarbans?|Mangrove forest|Alpine meadow|Thorn scrub|Conifer forest|Mangroves tolerate saline water and tidal flooding.`);
  add(9, 'Geography', 'Hard', `
Why do streams disappear into the Bhabar belt?|Pebbles allow infiltration|The land is frozen|Dunes block the water|The sea absorbs them|Coarse deposits at the Himalayan foothills let stream water sink underground.
Why can the Deccan interior be drier than the west coast at the same latitude?|It lies in a rain shadow|Its latitude prevents rain|It is closer to the sea|Its rivers are seasonal|Air loses much of its moisture while rising over the Western Ghats.
Two places differ by 15° of longitude. What is their approximate local solar time difference?|One hour|Four hours|Fifteen minutes|One minute|Earth rotates 360° in 24 hours, or about 15° per hour.
Which feature best explains braided channels in a sediment-rich river?|Deposition forms shifting bars|Groundwater dissolves all silt|Deep tides cut a single trench|Winds remove every deposit|Sediment bars divide the stream into channels that split and rejoin.
Why does Chennai get significant rain during the retreating monsoon?|Winds cross the Bay of Bengal|It lies west of the Ghats|Himalayan snow melts there|The local sea dries up|Northeasterly winds gain moisture over the bay before reaching the coast.`);

  add(10, 'Geography', 'Easy', `
Which soil is traditionally associated with cotton cultivation in the Deccan?|Black soil|Laterite soil|Desert soil|Mountain soil|Black soil retains moisture and supports cotton cultivation.
Which is a renewable source of energy?|Sunlight|Coal|Petroleum|Natural gas|Incoming solar energy is naturally replenished.
Which crop is commonly grown in the rabi season in northern India?|Wheat|Jute|Cotton|Paddy as a kharif crop|Wheat is generally sown in winter and harvested in spring.
Which mineral is the main ore of aluminium?|Bauxite|Mica|Hematite|Limestone|Aluminium is obtained from bauxite.
Which transport mode carries heavy bulk goods on inland rivers?|Waterways|Airways|Pipelines for gas|Mountain roads|Navigable rivers can carry large, heavy cargo in barges.`);
  add(10, 'Geography', 'Medium', `
Why do farmers plough along contours on slopes?|To slow surface runoff|To increase wind erosion|To remove topsoil|To speed drainage downhill|Contour furrows interrupt downhill flow and reduce soil loss.
Which crop needs standing water in many of its conventional fields?|Rice|Gram|Bajra|Mustard|Traditional paddy cultivation often uses flooded fields.
Which industry uses limestone as a major raw material?|Cement|Cotton textiles|Electronics|Silk weaving|Limestone supplies calcium for cement production.
Which practice replenishes groundwater most directly?|Collecting runoff in recharge pits|Paving fields|Clearing hillside forests|Lining every surface with concrete|Recharge pits let collected water percolate into the ground.
How does strip cropping reduce wind erosion?|Grass strips break the wind|It removes all vegetation|It dries the soil faster|It deepens river channels|Bands of grass among crops slow wind near the soil surface.`);
  add(10, 'Geography', 'Hard', `
Why might a sugar mill be located close to cane farms?|Cane is bulky and loses sucrose after harvest|Cane grows only near mills|Sugar cannot be stored|Mills need mountain air|Nearby processing cuts transport costs and limits sugar losses after cutting.
Two regions have similar rainfall but different water scarcity. Which factor could explain this?|Different demand and management|The same population density|Identical storage capacity|Exactly equal water use|Demand, storage and access all affect local water availability.
Which process helps explain the formation of laterite soils?|Intense leaching in wet, hot conditions|Glacial deposition|Marine salt crystallisation|Wind deposition in cold deserts|Heavy rain washes soluble material out of weathered rock in warm regions.
Where would shelter belts best address the main local cause of soil loss?|Wind-exposed arid fields|Flooded river channels|Snow-covered peaks|Deep lake beds|Rows of trees slow wind and limit removal of dry topsoil.
Why can a large dam reduce downstream floodplain fertility?|Its reservoir traps sediment|It raises all soil salinity instantly|It creates coal deposits|It blocks all sunlight|Sediment held behind the dam no longer reaches downstream fields as readily.`);

  add(9, 'Civics', 'Easy', `
In a representative democracy, who chooses the representatives?|Voters|Judges alone|Army chiefs|Hereditary rulers|Citizens use elections to choose their representatives.
What is India’s minimum voting age for Lok Sabha elections?|18 years|16 years|21 years|25 years|Indian citizens can register to vote from age eighteen.
Which document sets out India’s basic rules of government?|Constitution|Annual budget|Election manifesto|Census schedule|The Constitution creates institutions and defines their powers.
Which institution interprets the Constitution in disputes?|Judiciary|Cabinet secretariat|Election campaign office|Municipal council|Courts interpret the Constitution when deciding cases.
What is a constituency?|An area that elects a representative|A group of ministers|A court verdict|A party promise|Voters in a constituency elect a representative for that area.`);
  add(9, 'Civics', 'Medium', `
Which body conducts elections to India’s Parliament?|Election Commission of India|Union Cabinet|Supreme Court|Planning Commission|The Election Commission supervises elections to Parliament and state legislatures.
What is the main purpose of a secret ballot?|To protect a voter’s choice|To hide all candidates|To prevent vote counting|To stop campaigning|A private ballot helps voters choose freely without intimidation.
Which right lets a citizen approach the Supreme Court to enforce fundamental rights?|Right to constitutional remedies|Right to property|Right to contest any seat|Right to unrestricted trade|Article 32 allows people to seek enforcement of fundamental rights.
Who normally becomes Prime Minister after a Lok Sabha election?|The leader with majority support|The oldest elected member|The Chief Justice|The largest state’s governor|The Prime Minister must command the confidence of the Lok Sabha.
Why are seats reserved for Scheduled Castes and Scheduled Tribes in legislatures?|To support political representation|To give each voter two votes|To replace general elections|To eliminate constituencies|Reservation ensures representation for historically excluded communities.`);
  add(9, 'Civics', 'Hard', `
Elections occur regularly but only one party may legally compete. Which democratic condition is missing?|A meaningful choice of alternatives|Fixed polling dates|Paperwork for voters|A national capital|Free elections require a genuine opportunity to choose among alternatives.
The Lok Sabha passes a no-confidence motion. What must the Council of Ministers do?|Resign|Dissolve every state assembly|Cancel the Constitution|Appoint new judges|The Council of Ministers is collectively responsible to the Lok Sabha.
A court strikes down a law that violates a fundamental right. What power is it exercising?|Judicial review|Budget approval|Election supervision|Cabinet formation|Judicial review tests state action against the Constitution.
Why does a simple electoral majority face constitutional limits?|Minority rights also require protection|Majorities cannot pass laws|Elections have no legal role|Courts write party platforms|Constitutional rights bind elected governments and protect all citizens.
Why distinguish political and permanent executives?|Ministers set policy, officials provide continuity|Officials stand in every election|Ministers hold office for life|Only officials represent voters|Elected leaders direct policy while civil servants administer it across governments.`);

  add(10, 'Civics', 'Easy', `
What is federalism?|Division of powers between levels of government|Rule by one judge|Rule by the armed forces|Government without laws|Different levels of government exercise constitutionally assigned powers.
Which body includes all registered voters of a village area?|Gram Sabha|Union Cabinet|Rajya Sabha|State Cabinet|The Gram Sabha is the assembly of registered voters at the village level.
What do political parties primarily seek to do in elections?|Win office and implement policies|Appoint all judges|Conduct the census|Print all ballots|Parties contest elections on programmes they seek to carry out in government.
Which government level normally manages municipal services?|Urban local government|Union Parliament|Supreme Court|Election Commission|Municipal bodies handle many everyday civic services in towns and cities.
What is a coalition government?|A government formed by multiple parties|A government without members|Rule by a single judge|Direct rule by voters each day|Parties join together to form and support a government.`);
  add(10, 'Civics', 'Medium', `
Sharing power among the legislature, executive and judiciary is called what?|Horizontal power sharing|Vertical power sharing|Hereditary power|Community government|These institutions operate at the same level and check one another.
Which subject is on India’s Union List?|Defence|Police|Agriculture|Public health|National defence is assigned to the Union government.
Which principle allows different religions equal civic standing?|Secularism|Communalism|Monarchy|Censorship|A secular state protects religious freedom and equal citizenship.
What is an opposition party expected to do?|Scrutinise government decisions|Automatically approve all bills|Run all polling booths|Choose judges by itself|Opposition parties question policy and present alternatives.
How does decentralisation give citizens a more direct voice?|It moves decisions closer to communities|It ends all elections|It replaces local budgets|It removes local representatives|Local institutions make it easier for people to participate in nearby decisions.`);
  add(10, 'Civics', 'Hard', `
Which is a prudential reason for power sharing?|It lowers the risk of social conflict|It is valuable as an ideal in itself|It removes the need for debate|It guarantees one-party rule|A prudential reason focuses on practical benefits such as political stability.
Both Parliament and a state legislature may make laws on which type of subject?|Concurrent List|Union List only|State List only|Local by-law only|Both levels have legislative power over Concurrent List subjects.
Why does an independent judiciary support federalism?|It settles disputes over assigned powers|It appoints all village heads|It writes party manifestos|It fixes every local tax|Courts can resolve disagreements between levels over constitutional powers.
Why can internal party elections strengthen democracy?|Members gain influence over leadership|Candidates no longer need voters|Opposition parties disappear|Election rules become optional|Competitive internal elections can broaden participation in party decisions.
Which example represents vertical power sharing?|Union and states divide responsibilities|Courts review executive orders|Parliament questions ministers|Two parties share a cabinet|Vertical sharing allocates powers to different levels of government.`);
  function shuffled(items, rng) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  window.getQuestions = (grade, subject, difficulty, count, rng = Math.random) => {
    const rows = bank[[grade, subject, difficulty]];
    if (!rows) throw new Error('Unknown duel settings');
    return shuffled(rows, rng).slice(0, count).map(([text, answer, b, c, d, explanation]) => {
      const options = shuffled([answer, b, c, d], rng);
      return {text, options, correct: options.indexOf(answer), explanation};
    });
  };
})();
