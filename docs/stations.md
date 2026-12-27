# المحطات · Stations

مئة محطة، عشرة تصنيفات. كل محطة بتحسب من معادلاتها وترسم من نفس الأرقام.

A hundred stations across ten categories. Each one computes from its equations and draws from the same numbers.

## الديناميكا الهوائية — Aerodynamics (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 1 | القوى الأربع: الطيران توازن | The four forces: flight is a balance | الكتلة، الارتفاع، السرعة الحقيقية، الدفع | Mass, Altitude, True airspeed, Thrust |
| 2 | معادلة الرفع: السرعة بتربيع | The lift equation: speed enters squared | السرعة، معامل الرفع، مساحة الجناح، الارتفاع، الكتلة | Speed, Lift coefficient, Wing area, Altitude, Mass |
| 3 | المقطع والانحناء: الشكل بيصنع الرفع | Airfoil and camber: shape makes lift | الانحناء، السماكة، زاوية الهجوم | Camber, Thickness, Angle of attack |
| 4 | زاوية الهجوم والزاوية الحرجة | Angle of attack and the critical angle | زاوية الهجوم | Angle of attack |
| 5 | سرعة الانهيار والتحميل | Stall speed and load factor | الكتلة، الارتفاع، C_Lmax، زاوية البنك | Mass, Altitude, C_Lmax, Bank angle |
| 6 | أنواع المقاومة ومنحنى المقاومة | Drag types and the drag curve | C_D0، الاستطالة AR، كفاءة أوسوالد e، C_L الحالي | C_D0, Aspect ratio, Oswald efficiency e, Current C_L |
| 7 | المستحثة والطفيلية مع السرعة | Induced and parasite drag against speed | الكتلة، الارتفاع، C_D0، الاستطالة، كفاءة أوسوالد، السرعة | Mass, Altitude, C_D0, Aspect ratio, Oswald e, Speed |
| 8 | أفضل L/D والانزلاق | Best L/D and the glide | C_D0، الاستطالة، كفاءة أوسوالد، الكتلة، الارتفاع، السرعة | C_D0, Aspect ratio, Oswald e, Mass, Altitude, Speed |
| 9 | التهبيط والشرائح: رفع أكتر وسرعة أقل | Flaps and slats: more lift, lower speed | الكتلة، الارتفاع، درجة التهبيط | Mass, Altitude, Flap setting |
| 10 | ماخ والانضغاطية | Mach and compressibility | الارتفاع، رقم ماخ، الكتلة | Altitude, Mach number, Mass |

## ميكانيكا الطيران والأداء — Flight mechanics & performance (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 11 | التحميل واللفات | Load factor and turns | السرعة، البنك، الكتلة | Speed, Bank angle, Mass |
| 12 | الصعود والهبوط: القدرة الزائدة | Climb and descent: excess power | الكتلة، الارتفاع، القدرة المتاحة، السرعة | Mass, Altitude, Power available, Speed |
| 13 | مسافة الإقلاع | Takeoff distance | الكتلة، ارتفاع المطار، الحرارة فوق ISA، الدفع | Mass, Airport elevation, Temperature over ISA, Thrust |
| 14 | مسافة الهبوط | Landing distance | الكتلة، ارتفاع المطار، سرعة الاقتراب، معامل الفرملة، ريح أمامية | Mass, Airport elevation, Approach speed, Braking friction, Headwind |
| 15 | الارتفاع الكثافي | Density altitude | ارتفاع المطار، QNH، حرارة الهواء | Field elevation, QNH, Outside air temperature |
| 16 | مثلث الريح | The wind triangle | المسار المطلوب، السرعة الحقيقية، اتجاه الريح (من)، سرعة الريح | Course, True airspeed, Wind direction (from), Wind speed |
| 17 | المدى والتحمّل | Range and endurance | وزن الإقلاع، الوقود، L/D، TSFC، السرعة | Takeoff mass, Fuel, L/D, TSFC, Speed |
| 18 | سرعات V | The V speeds | الكتلة، C_Lmax، الارتفاع | Mass, C_Lmax, Altitude |
| 19 | الوزن والتوازن ومظروف CG | Weight, balance and the CG envelope | عدد الركاب، الحقائب، الوقود، موضع الحقائب | Passengers, Baggage, Fuel, Baggage station |
| 20 | تخطيط الوقود والاحتياطي | Fuel planning and reserves | مسافة الرحلة، السرعة الأرضية، الاستهلاك، مسافة البديل، وقود التاكسي | Trip distance, Ground speed, Fuel flow, Alternate distance, Taxi fuel |

## الاتزان والتحكّم — Stability & control (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 21 | الاتزان الساكن والهامش | Static stability and the margin | مركز الثقل، نقطة الحياد، ميل الرفع | CG position, Neutral point, Lift slope |
| 22 | الاتزان الحركي: وضعان | Dynamic stability: two modes | تخميد الوضع القصير، تردد الوضع القصير، تخميد الفيوجويد | Short-period damping ζ, Short-period frequency, Phugoid damping ζ |
| 23 | الزاوية الثنائية والتذبذب الهولندي | Dihedral and Dutch roll | الزاوية الثنائية، الانزلاق الجانبي، السرعة | Dihedral, Sideslip, Speed |
| 24 | أسطح التحكّم ومحاورها | Control surfaces and their axes | المصعد، الجنيح، الدفة | Elevator, Aileron, Rudder |
| 25 | الترّيم وزاوية المصعد | Trim and the elevator angle | السرعة، الكتلة، الهامش الساكن | Speed, Mass, Static margin |
| 26 | الطيران بالسلك وقانون C* | Fly-by-wire and the C* law | كسب القانون، التخميد، طلب معدّل الميل | Law gain, Damping, Requested pitch rate |
| 27 | الانعراج العكسي والجنيح التفاضلي | Adverse yaw and differential ailerons | انحراف الجنيح، التفاضل | Aileron deflection, Differential |
| 28 | الدوران: لفّة وانهيار معًا | The spin: a stalled roll and yaw | سرعة الدوران، زاوية الدوران، زاوية النزول، الارتفاع | Spin speed, Spin attitude, Descent angle, Altitude |
| 29 | الاستقرار الجانبي والزعنفة | Lateral stability and the fin | مساحة الزعنفة، ذراع الزعنفة، الانزلاق | Fin area, Fin arm, Sideslip |
| 30 | مظروف V-n | The V-n envelope | الكتلة، C_Lmax، السرعة، التحميل | Mass, C_Lmax, Speed, Load factor |

## الأنظمة والمحرّكات — Systems & powerplant (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 31 | المحرّك المكبسي: القدرة مع الارتفاع | Piston engine: power with altitude | القدرة المقننة، الارتفاع، اللفات، الشحن | Rated power, Altitude, RPM, Induction |
| 32 | الدفع ودرجة حرارة العادم | Thrust and exhaust gas temperature | الدفع عند مستوى البحر، الارتفاع، الدفع المطلوب | Sea-level thrust, Altitude, Thrust setting |
| 33 | المروحة: الدفع والكفاءة | The propeller: thrust and efficiency | السرعة، القدرة، اللفات، القطر | Speed, Shaft power, Propeller RPM, Diameter |
| 34 | الهيدروليك: القوة من الضغط | Hydraulics: force from pressure | ضغط النظام، مساحة الأسطوانة، التدفّق | System pressure, Piston area, Flow |
| 35 | الكهرباء: الحمل والمولّدات | Electrics: load and generators | الأفينيونكس، الإضاءة، موانع التجمّد، سعة المولّد، سعة البطارية | Avionics, Lighting, Anti-ice, Generator capacity, Battery capacity |
| 36 | نظام الوقود واختلال الخزانات | The fuel system and tank imbalance | استهلاك يسار، استهلاك يمين، سعة الخزان، حد الاختلال | Left flow, Right flow, Tank capacity, Imbalance limit |
| 37 | الضغط والأكسجين | Pressurisation and oxygen | ارتفاع الطائرة، ارتفاع الكابينة، معدّل تغيير الكابينة | Aircraft altitude, Cabin altitude, Cabin rate |
| 38 | التجمّد وحمايته | Icing and ice protection | حرارة الهواء، محتوى الماء، السرعة، زمن التعرّض | Static air temperature, Liquid water content, Speed, Exposure time |
| 39 | العجل والفرامل: الطاقة حرارة | Gear and brakes: energy becomes heat | الكتلة، سرعة اللمس، عدد العجل | Mass, Touchdown speed, Wheels |
| 40 | هواء التغذية وتكلفته | Bleed air and what it costs | الدفع النظيف، عدد الباكات، موانع التجمّد، الارتفاع | Clean thrust, Packs, Anti-ice, Altitude |

## الأجهزة والأفينيونكس — Instruments & avionics (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 41 | البيتوت-ستاتيك: من ضغط لسرعة | Pitot-static: pressure into speed | السرعة المعروضة، الارتفاع، الريح (موجب = خلفي) | Indicated airspeed, Altitude, Wind (positive = tail) |
| 42 | الارتفاع وضبط QNH | Altitude and the QNH setting | ارتفاع المطار، QNH الحقيقي، الضبط في العدّاد، الحرارة | Field elevation, Actual QNH, Altimeter setting, Temperature |
| 43 | مؤشّر معدّل الصعود والتأخير | The VSI and its lag | معدّل الصعود الحقيقي، ثابت الزمن | True rate of climb, Time constant |
| 44 | الجيروسكوب: صلابة ومبادرة | Gyroscope: rigidity and precession | سرعة الدوران، عزم القصور، عزم الإزعاج | Rotor speed, Moment of inertia, Disturbing torque |
| 45 | مؤشّر الوضع وحدوده | The attitude indicator and its limits | الميل، البنك | Pitch, Bank |
| 46 | البوصلة: انحراف وتحرّف | The compass: variation and deviation | المسار الحقيقي، الانحراف الأرضي، التحرّف المعدني | True heading, Variation, Deviation |
| 47 | شاشة PFD | The primary flight display | السرعة، الارتفاع، الاتجاه، الميل، البنك | Speed, Altitude, Heading, Pitch, Bank |
| 48 | الطيار الآلي: التقاط الارتفاع | The autopilot: altitude capture | الكسب K، تأخير الطائرة، الارتفاع الحالي، الارتفاع المطلوب | Gain K, Aircraft lag, Current altitude, Target altitude |
| 49 | TCAS: وقت الوصول | TCAS: time to closest approach | المسافة، سرعة التقارب، فرق الارتفاع | Range, Closing speed, Altitude difference |
| 50 | تحذير التضاريس EGPWS | EGPWS terrain warning | الارتفاع فوق التضاريس، معدّل النزول، صعود التضاريس، السرعة الأرضية | Height above terrain, Sink rate, Terrain rise, Ground speed |

## الملاحة — Navigation (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 51 | الحساب الميت: من اتجاه لموقع | Dead reckoning: heading to position | الاتجاه، السرعة الحقيقية، اتجاه الريح (من)، سرعة الريح، الزمن | Heading, True airspeed, Wind from, Wind speed, Time |
| 52 | VOR وDME: شعاع ومسافة | VOR and DME: radial and range | الشعاع المختار، اتجاه الطائرة من المحطة، قراءة DME، الارتفاع | Selected radial, Bearing from station, DME range, Altitude |
| 53 | ILS ومسار الانحدار | ILS and the glideslope | المسافة للعتبة، زاوية المسار، ارتفاعك | Distance to threshold, Glideslope angle, Your altitude |
| 54 | RNAV وRNP: الدقة المطلوبة | RNAV and RNP: required accuracy | RNP، HDOP، خطأ القياس | RNP, HDOP, Measurement sigma |
| 55 | الدايرة العظمى وخط الثبات | Great circle and rhumb line | خط عرض البداية، طول البداية، خط عرض النهاية، طول النهاية | Start latitude, Start longitude, End latitude, End longitude |
| 56 | الانحراف الأرضي على الطريق | Variation along the route | طول البداية، طول النهاية، الانحراف عند البداية، التغيّر لكل 10° طول، المسار الحقيقي | Start longitude, End longitude, Variation at start, Change per 10° longitude, True course |
| 57 | قراءة الخريطة والمقياس | Reading the chart and its scale | مقام المقياس، المسافة على الورق، السرعة الأرضية، فرق الكنتور | Scale denominator, Paper distance, Ground speed, Contour interval |
| 58 | نمط الانتظار والريح | The holding pattern and wind | المسار الداخلي، السرعة الحقيقية، اتجاه الريح (من)، سرعة الريح | Inbound course, True airspeed, Wind from, Wind speed |
| 59 | خطة الرحلة: قطع ووقود | The flight plan: legs and fuel | القطعة 1، القطعة 2، القطعة 3، السرعة الأرضية، الاستهلاك | Leg 1, Leg 2, Leg 3, Ground speed, Fuel flow |
| 60 | RAIM وهندسة الأقمار | RAIM and satellite geometry | عدد الأقمار، HDOP، خطأ القياس، حد المرحلة | Satellites, HDOP, Measurement sigma, Phase limit |

## المراقبة الجوية والمجال الجوي — ATC & airspace (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 61 | فئات المجال الجوي A–G | Airspace classes A–G | الفئة، الارتفاع | Class, Altitude |
| 62 | الفصل بين الطائرات | Separation between aircraft | فرق الارتفاع، المسافة الأفقية، سرعة التقارب | Altitude difference, Lateral distance, Closing speed |
| 63 | التصاريح وقراءة الرجوع | Clearances and readback | الارتفاع المصرّح، كود الترانسپوندر، التردد | Cleared altitude, Squawk, Frequency |
| 64 | التوجيه الراداري والتقاطع | Radar vectors and interception | السرعة، زاوية التقاطع، البنك المستخدم | Speed, Intercept angle, Bank used |
| 65 | اضطراب المستيقظ والفصل | Wake turbulence separation | الطائرة الأمامية، الطائرة الخلفية، سرعة الاقتراب | Leader, Follower, Approach speed |
| 66 | العبارات القياسية | Standard phraseology | العبارة | Phrase |
| 67 | ADS-B وتشفير الموقع | ADS-B and position encoding | خط العرض، معدّل التحديث، السرعة الأرضية | Latitude, Update rate, Ground speed |
| 68 | التاكسي وأقصر مسار | Taxi routing and the shortest path | البوابة، سرعة التاكسي | Gate, Taxi speed |
| 69 | تسلسل الاقتراب | Approach sequencing | الفاصل الحالي، السرعة الأرضية، الفاصل المطلوب | Current spacing, Ground speed, Required spacing |
| 70 | الفتحات وتنظيم التدفّق | Slots and flow control | الطلب، السعة، استهلاك الانتظار | Demand, Capacity, Holding fuel flow |

## الطقس — Weather (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 71 | الغلاف الجوي القياسي ISA | The standard atmosphere (ISA) | الارتفاع | Altitude |
| 72 | QNH وQFE | QNH and QFE | QNH، ارتفاع المطار، ارتفاعك الحالي | QNH, Field elevation, Your altitude |
| 73 | قص الريح والميكروبرست | Wind shear and the microburst | شدة قص الريح، السرعة الابتدائية، الارتفاع | Shear strength, Initial speed, Height |
| 74 | مستوى التجمّد ونوع الجليد | Freezing level and icing type | حرارة السطح، ارتفاعك | Surface temperature, Your altitude |
| 75 | العاصفة الرعدية وCAPE | The thunderstorm and CAPE | حرارة السطح، نقطة الندى، معدّل سقوط البيئة | Surface temperature, Dew point, Environmental lapse rate |
| 76 | الشبورة والرؤية | Fog and visibility | الحرارة، نقطة الندى، الريح | Temperature, Dew point, Wind |
| 77 | قراءة METAR | Decoding a METAR | اتجاه الريح، سرعة الريح، اتجاه المدرج | Wind direction, Wind speed, Runway heading |
| 78 | قراءة TAF | Decoding a TAF | الرؤية، السقف، الريح | Visibility, Ceiling, Wind |
| 79 | التيار النفّاث | The jet stream | فرق الحرارة، المسافة بينهم، خط العرض، مسافة الرحلة | Temperature difference, Distance, Latitude, Route distance |
| 80 | الاضطراب ورقم ريتشاردسون | Turbulence and the Richardson number | تدرّج الحرارة الكامنة، قص الريح | Potential temperature gradient, Wind shear |

## المطارات والتشغيل — Airports & operations (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 81 | المسافات المعلنة للمدرج | Declared distances | TORA، منطقة الخلوص، منطقة التوقف، العتبة المتزحلقة | TORA, Clearway, Stopway, Displaced threshold |
| 82 | خلوص العوائق | Obstacle clearance | مسافة العائق، ارتفاع العائق، زاوية المسار، الهامش المطلوب | Obstacle distance, Obstacle height, Path angle, Required OCH |
| 83 | توزيع البوابات | Stand allocation | عدد الطائرات، طائرات عريضة، متوسط المسافة | Aircraft, Wide-body aircraft, Average taxi distance |
| 84 | الدوران الأرضي والمسار الحرج | Turnaround and the critical path | عدد الركاب، الحقائب، الوقود | Passengers, Bags, Fuel uplift |
| 85 | MEL وصلاحية الطيران | The MEL and dispatch | الفئة، أيام من الكشف | Category, Days since finding |
| 86 | فحوص الصيانة والفواصل | Maintenance checks and intervals | ساعات الطيران شهريًا، ساعات منذ آخر A، أيام تشغيل شهريًا | Monthly flight hours, Hours since last A, Operating days per month |
| 87 | سعة المدرج والطابور | Runway capacity and the queue | زمن إشغال المدرج، الطلب، نسبة الطائرات الثقيلة | Runway occupancy time, Demand, Heavy aircraft share |
| 88 | ورقة التحميل والتغيير الأخير | The loadsheet and the last-minute change | الركاب، الشحن، راكب أخير، المنطقة | Passengers, Cargo, Last-minute passengers, Seating zone |
| 89 | تعبئة الوقود والكثافة | Fuel uplift and density | الوقود المطلوب، حرارة الوقود، معدّل التعبئة | Required fuel, Fuel temperature, Uplift rate |
| 90 | الضجيج وحظر الليل | Noise and the night curfew | الحصة الليلية، طائرات قديمة، وزن الحركة القديمة | Night quota, Older aircraft, Old aircraft weight |

## السلامة والعوامل البشرية — Safety & human factors (10)

| # | المحطة | Station | المتغيّرات | Variables |
|---|---|---|---|---|
| 91 | سلسلة الحادث | The accident chain | ثقب: تنظيمي، ثقب: إشرافي، ثقب: ظروف، ثقب: فعل | Organisational hole, Supervision hole, Precondition hole, Act hole |
| 92 | إدارة موارد الطاقم CRM | Crew resource management | نسبة التأكيد، عدد الخطوات، تدرّج السلطة | Confirmation rate, Steps, Authority gradient |
| 93 | الإجهاد وحدود ساعات الطيران | Fatigue and flight time limits | وقت البدء، عدد القطاعات، الراحة قبل | Report time, Sectors, Rest before |
| 94 | قوائم التحقق والانتقاء | Checklists and omission | احتمال نسيان بند، عدد البنود، قراءة سريعة؟ | Per-item miss rate, Items, Rushed reading |
| 95 | قرار الهبوط أو الدوران | Land or go around | المسافة المتاحة، سرعة اللمس، الوزن، ريح أمامية | LDA, Touchdown speed, Mass, Headwind |
| 96 | تشريح حالة: AF447 | Case anatomy: AF447 | ارتفاع التطواف، زمن السقوط | Cruise level, Time to impact |
| 97 | مصفوفة المخاطر SMS | The SMS risk matrix | الاحتمال، الشدة، الاحتمال بعد التخفيف | Likelihood, Severity, Likelihood after mitigation |
| 98 | الإبلاغ عن الأحداث | Occurrence reporting | أحداث حقيقية، نسبة الإبلاغ، عقوبة على الخطأ | Actual events, Reporting rate, Punishment for error |
| 99 | إدارة التهديد والخطأ TEM | Threat and error management | تهديدات، أخطاء، تدخّلات مضادة | Threats, Errors, Countermeasures |
| 100 | أداء السلامة بالأرقام | Safety performance in numbers | المعدّل، عدد الرحلات | Rate per million sectors, Flights |

